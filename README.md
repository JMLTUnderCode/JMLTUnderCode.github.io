<div align="center">

# Junior M. Lara T.

**Software Developer | Automations**

Carta de presentación pública en [jmltundercode.github.io](https://jmltundercode.github.io/), separada del [portafolio](https://jmltundercode.github.io/portfolio/).

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white&style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white&style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge)

[Sitio](https://jmltundercode.github.io/) · [Portafolio](https://jmltundercode.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/jmltundercode) · [GitHub](https://github.com/JMLTUnderCode)

</div>

Mi carta de presentación profesional en un solo enlace: mi foto, mi perfil y mi currículum listo para descargar en español o inglés. Un toque abre WhatsApp, Telegram, el correo o mi portafolio, y «Guardar contacto» deja mis datos en la agenda de quien me visita. Pensada mobile-first, con tema claro y oscuro, para que escanear el QR sea el paso más corto entre conocerme y escribirme.

## QR

El QR del dominio base se genera en dos orientaciones. El README muestra la vertical:

<img src="qr-y.svg" alt="QR jmltundercode.github.io" width="420">

La variante horizontal existe como [`qr-x.svg`](https://github.com/JMLTUnderCode/JMLTUnderCode.github.io/blob/main/qr-x.svg).

## Stack

- React 19 + TypeScript + Vite 7
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Biome (lint/formato)
- Vitest + Playwright (E2E)
- pnpm `12.23.0`, Node `>=22.22.2`
- Python 3.12 + `segno` y `Pillow` para generar las variantes del QR

## Desarrollo

```bash
pnpm install
pnpm run dev
```

## Validación

```bash
pnpm run validate
```

Ejecuta 6 fases (instalación con lockfile, Biome, typecheck, cobertura, build y E2E) mediante `scripts/validate.mjs`.

## Despliegue

- PRs: `.github/workflows/validate.yml`.
- `main`: despliegue con `peaceiris/actions-gh-pages@v4` a `gh-pages`.
- QR: workflow independiente en `main` (disparo acotado a `scripts/generate-qr.py`, `requirements.txt` y `public/logo.png`).
