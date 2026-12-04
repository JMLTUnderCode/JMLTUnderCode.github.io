import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { LanguageToggle, ThemeToggle } from '../../src/components/Toggles';
import { LanguageProvider } from '../../src/context/LanguageContext';
import { ThemeProvider } from '../../src/context/ThemeContext';

function createStorageMock() {
    const store: Record<string, string> = {};
    return {
        getItem: (key: string) => (key in store ? store[key] : null),
        setItem: (key: string, value: string) => {
            store[key] = value;
        },
        removeItem: (key: string) => {
            delete store[key];
        },
        clear: () => {
            for (const key of Object.keys(store)) delete store[key];
        },
        key: (index: number) => Object.keys(store)[index] ?? null,
        get length() {
            return Object.keys(store).length;
        },
    };
}

function renderToggles() {
    return render(
        <LanguageProvider>
            <ThemeProvider>
                <ThemeToggle />
                <LanguageToggle />
            </ThemeProvider>
        </LanguageProvider>
    );
}

describe('Toggles', () => {
    beforeEach(() => {
        Object.defineProperty(window, 'localStorage', {
            value: createStorageMock(),
            writable: true,
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('renderiza ambos botones con aria-label', () => {
        renderToggles();
        expect(
            screen.getByRole('button', {
                name: /toggle light\/dark theme|cambiar tema claro\/oscuro/i,
            })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: /switch to spanish|cambiar a inglés/i })
        ).toBeInTheDocument();
    });

    it('alterna el tema al hacer clic y persiste en localStorage', async () => {
        const user = userEvent.setup();
        renderToggles();
        const themeButton = screen.getByRole('button', {
            name: /toggle light\/dark theme|cambiar tema claro\/oscuro/i,
        });
        await user.click(themeButton);
        expect(window.localStorage.getItem('landing:theme')).toBeTruthy();
    });

    it('alterna el idioma al hacer clic y persiste en localStorage', async () => {
        const user = userEvent.setup();
        renderToggles();
        const langButton = screen.getByRole('button', {
            name: /switch to spanish|cambiar a inglés/i,
        });
        await user.click(langButton);
        expect(window.localStorage.getItem('landing:lang')).toBeTruthy();
    });
});
