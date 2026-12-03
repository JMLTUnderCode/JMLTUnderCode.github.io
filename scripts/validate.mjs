#!/usr/bin/env node
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const isTty = process.stdout.isTTY;
const useColor = isTty && !process.env.NO_COLOR;
const isCi = Boolean(process.env.CI);
const color = {
    green: (text) => (useColor ? `\x1b[32m${text}\x1b[0m` : text),
    red: (text) => (useColor ? `\x1b[31m${text}\x1b[0m` : text),
    cyan: (text) => (useColor ? `\x1b[36m${text}\x1b[0m` : text),
    dim: (text) => (useColor ? `\x1b[2m${text}\x1b[0m` : text),
    bold: (text) => (useColor ? `\x1b[1m${text}\x1b[0m` : text),
};
const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const okMark = color.green('✔');
const failMark = color.red('✖');

function quoteCmdArg(arg) {
    if (arg === '') return '""';
    if (!/[ \t"&()<>|^]/.test(arg)) return arg;
    return `"${arg.replace(/"/g, '""')}"`;
}

function resolveCommand(command) {
    if (process.platform !== 'win32') return command;

    const extensions = ['.cmd', '.exe', '.bat', ''];
    const pathEntries = (process.env.PATH || '').split(path.delimiter);
    for (const entry of pathEntries) {
        for (const extension of extensions) {
            const candidate = path.join(entry, `${command}${extension}`);
            if (fs.existsSync(candidate)) return candidate;
        }
    }
    return command;
}

function runCommand(command, args, options = {}) {
    return new Promise((resolve) => {
        const executable = resolveCommand(command);
        const isWindowsBatch = process.platform === 'win32' && /\.(cmd|bat)$/i.test(executable);
        const child = isWindowsBatch
            ? spawn(
                  process.env.ComSpec || 'cmd.exe',
                  ['/d', '/s', '/c', [executable, ...args].map(quoteCmdArg).join(' ')],
                  {
                      cwd: options.cwd || process.cwd(),
                      env: process.env,
                      shell: false,
                      stdio: ['ignore', 'pipe', 'pipe'],
                  }
              )
            : spawn(executable, args, {
                  cwd: options.cwd || process.cwd(),
                  env: process.env,
                  shell: false,
                  stdio: ['ignore', 'pipe', 'pipe'],
              });

        let stdout = '';
        let stderr = '';
        child.stdout.on('data', (chunk) => {
            stdout += chunk.toString();
        });
        child.stderr.on('data', (chunk) => {
            stderr += chunk.toString();
        });
        child.on('error', (error) => {
            resolve({ code: 1, stdout, stderr: `${stderr}\n${error.message}`.trim() });
        });
        child.on('close', (code) => {
            resolve({ code: code ?? 1, stdout, stderr });
        });
    });
}

function startSpinner(label) {
    let index = 0;
    let active = true;
    const render = () => {
        if (!active) return;
        const frame = color.cyan(frames[index % frames.length]);
        const line = `${frame} ${label}`;
        if (isTty) {
            process.stdout.write(`\r\x1b[2K${line}`);
        }
        index += 1;
    };

    render();
    const timer = isTty ? setInterval(render, 80) : null;

    return {
        stop(success, detail = '') {
            active = false;
            if (timer) clearInterval(timer);
            const mark = success ? okMark : failMark;
            const suffix = detail ? ` ${color.dim(detail)}` : '';
            const line = `${mark} ${label}${suffix}`;
            if (isTty) {
                process.stdout.write(`\r\x1b[2K${line}\n`);
            } else {
                console.log(line);
            }
        },
    };
}

function formatCommand(command, args) {
    return [command, ...args].map(quoteCmdArg).join(' ');
}

function stripAnsi(text) {
    return text.replace(new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g'), '');
}

function extractDiagnostics(output) {
    return output
        .split(/\r?\n/)
        .map((line) => stripAnsi(line).trim())
        .filter((line) => {
            if (!line) return false;
            if (/^(?:✓|ok\b|pass\b|√)/i.test(line)) return false;
            return /^(?:\(!\)|⚠)|\b(?:warn(?:ing)?|error|failed|failure|deprecated)\b/i.test(line);
        })
        .join('\n')
        .trim();
}

async function runPhase(phase) {
    const [command, args] = phase.command;
    const spinner = startSpinner(phase.label);
    const result = await runCommand(command, args);
    const ok = result.code === 0;
    spinner.stop(ok);
    console.log(`${' '.repeat(10)}${color.dim('Cmd:')} ${formatCommand(command, args)}`);

    const output = [result.stdout, result.stderr].filter(Boolean).join('\n').trim();
    if (!ok) {
        if (output) {
            console.error(`\n${color.red('Detalle del error:')}\n${output}\n`);
        }
    } else {
        const diagnostics = extractDiagnostics(output);
        if (diagnostics) {
            console.log(`${color.dim('Avisos:')}\n${diagnostics}`);
        }
    }

    return { ...result, ok };
}

function printApprovalBox(message) {
    const ansiPattern = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');
    const visibleLength = (text) => text.replace(ansiPattern, '').length;
    const width = Math.max(visibleLength(message) + 8, 34);
    const inner = width - 2;
    const left = Math.floor((inner - visibleLength(message)) / 2);
    const right = inner - visibleLength(message) - left;
    const top = `┌${'─'.repeat(inner)}┐`;
    const middle = `│${' '.repeat(left)}${message}${' '.repeat(right)}│`;
    const bottom = `└${'─'.repeat(inner)}┘`;
    console.log('');
    console.log(color.green(top));
    console.log(color.green(middle));
    console.log(color.green(bottom));
}

async function main() {
    const phases = [
        {
            label: 'Fase 1: Instalación de dependencias',
            command: ['pnpm', ['install', '--frozen-lockfile']],
        },
        {
            label: 'Fase 2: Validación con Biome',
            command: ['pnpm', ['run', isCi ? 'check' : 'check:fix']],
        },
        {
            label: 'Fase 3: Verificación de tipos TypeScript',
            command: ['pnpm', ['run', 'typecheck']],
        },
        {
            label: 'Fase 4: Tests unitarios y de integración',
            command: ['pnpm', ['run', 'test:coverage']],
        },
        {
            label: 'Fase 5: Build de producción',
            command: ['pnpm', ['run', 'build']],
        },
        {
            label: 'Fase 6: Tests E2E con Playwright',
            command: ['pnpm', ['run', 'test:e2e']],
        },
    ];

    for (const phase of phases) {
        const result = await runPhase(phase);
        if (!result.ok) {
            process.exitCode = 1;
            return;
        }
    }

    printApprovalBox(color.bold('Aprobado'));
}

main().catch((error) => {
    console.error(color.red(`Error inesperado: ${error.message}`));
    process.exitCode = 1;
});
