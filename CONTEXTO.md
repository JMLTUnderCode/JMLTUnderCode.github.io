# CONTEXTO.md

Describe el contexto del repositorio. Es agnóstico al agente.

## Resumen del proyecto

- Nombre: `jmltundercode.github.io`
- Propósito: carta de presentación pública en `https://jmltundercode.github.io/`, separada del portafolio (`https://jmltundercode.github.io/portfolio/`). Una sola tarjeta mobile-first con foto, nombre, título profesional, enlaces de contacto (Telegram, WhatsApp, correo, LinkedIn, portafolio), selector de idioma EN/ES y descarga de CV según el idioma activo.
- Estado: implementada la tarjeta de presentación (estructura de A6575.github.io adaptada con la paleta de example-styles).

## Stack y tooling

- Lenguaje(s): TypeScript (React) para la app; Python para generación del QR.
- Runtime / versión: Node `>=22.22.2` en CI; Python 3.12.
- Gestor de paquetes: pnpm `12.23.0`.
- Frameworks / librerías clave: React 19, Vite 7, Tailwind CSS v4 (`@tailwindcss/vite`), Biome, Vitest + `@vitest/coverage-v8` + jsdom + Testing Library, Playwright. Python: `segno` (QR SVG).
- Contenedor de CI: `mcr.microsoft.com/playwright:v1.65.1-noble` (versión alineada con `@playwright/test`).

## Estructura relevante

- Directorios principales: `src/` (app), `tests/` (unitarias y E2E), `scripts/` (incluye `validate.mjs` y `generate-qr.py`), `.github/workflows/`.
- Entrypoints: `src/main.tsx` monta `src/App.tsx` en `#root`.
- Archivos de configuración: `vite.config.ts`, `tsconfig*.json`, `biome.json`, `playwright.config.ts`, `package.json`, `requirements.txt`.

## Comandos de verificación

- Instalación: `pnpm install --frozen-lockfile`
- Lint/formato: `pnpm run check` (CI) / `pnpm run check:fix` (local)
- Typecheck: `pnpm run typecheck` (y `typecheck:e2e`)
- Tests: `pnpm run test` / `pnpm run test:coverage`
- E2E: `pnpm run test:e2e`
- Build: `pnpm run build`
- Preview: `pnpm run preview`
- Validación completa: `pnpm run validate` (ejecuta `scripts/validate.mjs`, 6 fases)

## Convenciones del proyecto

- Estilo de código: Biome con indentación 4, `lineWidth` 100, comillas simples, `semicolons: always`, `trailingCommas: es5`.
- TypeScript estricto: `strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`.
- `base: '/'` en Vite (sitio en raíz, no en subruta).
- Clave de `localStorage` propia: `landing:lang` (no colisiona con `portfolio:lang`).
- QR: dos variantes SVG generadas por `scripts/generate-qr.py`; `qr-y.svg` (vertical) es la que se renderiza en README con `<img src="qr-y.svg" ...>`, `qr-x.svg` (horizontal) solo se enlaza. No usar `![](...)` ni SVG inline.

## Restricciones y notas operativas

- Sin router: una sola tarjeta; `react-router-dom` no aplica.
- CVs disponibles en `public/cv/CV-Junior-Lara-EN.pdf` y `public/cv/CV-Junior-Lara-ES.pdf`; foto de perfil en `public/profile.jpg`.
- Datos de contacto definidos en `src/data/contact.ts`.
- Generación de QR en workflow separado en `main` con `paths` acotados para evitar bucles.
- Sitio de usuario publica por defecto desde `main`; hay que fijar `gh-pages` como fuente tras el primer despliegue.
- Servicios externos / credenciales: ninguna por ahora.
