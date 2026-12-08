# DEVELOPER_GUIDE.md

Guía técnica del repositorio. Para los hechos resumidos del proyecto consulta `CONTEXTO.md`; para el comportamiento del agente, `AGENTS.md`.

## 1. Requisitos

- Node.js `>=22.22.2` (definido en `package.json`).
- pnpm `12.23.0` (`packageManager`).
- Python 3.12 con `segno` y `Pillow` solo si vas a regenerar el QR.
- Chromium de Playwright para la suite E2E.

```bash
pnpm exec playwright install chromium
```

## 2. Puesta en marcha

```bash
pnpm install
pnpm run dev
```

Vite sirve la aplicación en `http://localhost:5173/` (sitio en la raíz, `base: '/'`). Para revisar el build de producción:

```bash
pnpm run build
pnpm run preview
```

## 3. Scripts

| Comando                  | Propósito                                                                 |
| ------------------------ | ------------------------------------------------------------------------- |
| `pnpm run dev`           | Servidor de desarrollo de Vite.                                           |
| `pnpm run build`         | `tsc -b` y build de producción en `dist/`.                                |
| `pnpm run preview`       | Sirve localmente el build de producción.                                  |
| `pnpm run lint`          | Solo lint de Biome sobre `src`, `tests` y `scripts`.                      |
| `pnpm run check`         | Valida formato y lint sin modificar archivos (lo usa el CI).              |
| `pnpm run check:fix`     | Aplica las correcciones automáticas de Biome.                             |
| `pnpm run typecheck`     | Verifica TypeScript de la aplicación.                                     |
| `pnpm run typecheck:e2e` | Verifica TypeScript de los tests E2E.                                     |
| `pnpm run test`          | Tests unitarios y de integración con Vitest.                              |
| `pnpm run test:coverage` | Tests con reporte de cobertura.                                           |
| `pnpm run test:e2e`      | Suite E2E de Playwright contra un preview en `http://localhost:4173/`.    |
| `pnpm run validate`      | Pipeline completo de validación por fases (`scripts/validate.mjs`).       |

## 4. Estructura del proyecto

```text
src/
  App.tsx                 Composición de la tarjeta y providers
  main.tsx                Entrada: monta la app en #root
  components/             LinkCard, Toggles, iconos
  context/                LanguageContext y ThemeContext
  data/contact.ts         Perfil, enlaces y rutas de CV
  hooks/                  useLanguage, useTheme, useLinks
  i18n/translations.ts    Textos ES/EN
  pages/MainPage.tsx      Página única
  styles/index.css        Tailwind y tokens de tema
tests/
  unit/                   Vitest + Testing Library
  e2e/                    Playwright
public/
  cv/                     CV en PDF (ES/EN)
  profile.jpg             Foto de perfil
  logo.png                Logo usado para generar el QR
scripts/
  validate.mjs            Pipeline de validación
  generate-qr.py          Generador de variantes SVG del QR
.github/workflows/        validate.yml, deploy.yml, qr.yml
qr-x.svg, qr-y.svg        Variantes del QR versionadas en la raíz
```

## 5. Arquitectura de la aplicación

- **Una sola página, sin router.** `MainPage` compone la tarjeta; `react-router-dom` no aplica.
- **Datos centralizados.** `src/data/contact.ts` define `profile`, `contact` y las rutas de CV. Los enlaces se construyen en `src/hooks/useLinks.tsx`; WhatsApp añade el mensaje precargado con `encodeURIComponent`.
- **Idioma.** `LanguageContext` mantiene el idioma, persiste la clave `landing:lang` en `localStorage` y escribe `documentElement.lang` y el `meta[name="description"]` desde `MainPage`.
- **Tema.** `ThemeContext` aplica `data-theme` en `documentElement`; los colores viven como tokens en `src/styles/index.css`.
- **vCard.** El botón «Guardar contacto» construye una vCard 3.0 en memoria, la descarga como `.vcf` y revoca el `objectURL`; no hay backend ni servicio externo.
- **CV.** La descarga cambia según el idioma activo entre `public/cv/CV-Junior-Lara-ES.pdf` y `CV-Junior-Lara-EN.pdf`.

## 6. Convenciones

- Biome con indentación de 4 espacios, `lineWidth` 100, comillas simples, punto y coma obligatorio y `trailingCommas: es5`.
- TypeScript estricto con `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` y `erasableSyntaxOnly`.
- Identificadores y nombres de archivo en inglés; textos de interfaz en `src/i18n/translations.ts`.
- El prefijo de `localStorage` es propio (`landing:`), para no colisionar con el portafolio.
- No uses `![](...)` ni SVG inline para el QR del README: se renderiza con `<img src="qr-y.svg" ...>`.

## 7. Validación

`pnpm run validate` ejecuta `scripts/validate.mjs`, que corre las fases en orden y se detiene en el primer fallo. Cada fase anuncia su comando con `Cmd:`; cuando pasa, solo imprime avisos y errores; cuando falla, imprime la salida completa.

| Fase | Comando                          | Propósito                                  |
| ---- | -------------------------------- | ------------------------------------------ |
| 1    | `pnpm install --frozen-lockfile` | Instalar dependencias con el lockfile.     |
| 2    | `check:fix` en local / `check` en CI | Formato y lint con Biome.               |
| 3    | `pnpm run typecheck`             | Verificar TypeScript de la app.            |
| 4    | `pnpm run test:coverage`         | Tests unitarios con cobertura.             |
| 5    | `pnpm run build`                 | Build de producción.                       |
| 6    | `pnpm run test:e2e`              | Suite E2E de Playwright.                   |

Cobertura mínima (Vitest): 70 % líneas, 70 % funciones, 60 % ramas y 70 % sentencias sobre `src/**`, excluyendo `src/main.tsx` y `src/vite-env.d.ts`.

Playwright usa `baseURL: http://localhost:4173/`, un worker, y proyectos `desktop` (Chrome) y `mobile` (Pixel 5). Levanta el preview automáticamente con `--strictPort` y guarda `playwright-report/` y `test-results/`, ambos ignorados por Git.

## 8. Integración continua

- **`.github/workflows/validate.yml`** — en cada PR a `main`. Corre dentro de `mcr.microsoft.com/playwright:v1.65.1-noble`, prepara pnpm y Node 22 con caché, instala con `--frozen-lockfile`, instala Chromium y ejecuta `pnpm run validate`. Si falla, publica `playwright-report/` como artefacto.
- **`.github/workflows/deploy.yml`** — en cada push a `main`. Instala con lockfile, construye y publica `dist/` en la rama `gh-pages` con `peaceiris/actions-gh-pages@v4` y `GITHUB_TOKEN`.
- **`.github/workflows/qr.yml`** — manual (`workflow_dispatch`) o en push a `main` que toque `scripts/generate-qr.py`, `requirements.txt` o `public/logo.png`. Genera ambos SVG y los commitea como `github-actions[bot]` solo si cambian.

La imagen de CI debe mantener la etiqueta de Playwright alineada con `@playwright/test` (`1.65.1`); si subes la dependencia, actualiza también la imagen.

## 9. Despliegue en GitHub Pages

1. El workflow `deploy.yml` publica en la rama `gh-pages`.
2. En el repositorio de usuario, GitHub Pages publica por defecto desde `main`; tras el primer despliegue hay que fijar la fuente en **Settings → Pages → Deploy from a branch → `gh-pages` / root**. Sin ese ajuste el dominio sirve el código fuente y no la aplicación.

El sitio vive en la raíz (`https://jmltundercode.github.io/`), por eso `base: '/'`. El portafolio es un repositorio aparte servido en `/portfolio/`.

## 10. Generación del QR

`scripts/generate-qr.py` produce dos variantes del mismo contenido (`https://jmltundercode.github.io/`), con el logo de `public/logo.png`:

- `qr-y.svg`: orientación vertical, la que muestra el README.
- `qr-x.svg`: orientación horizontal, solo enlazada.

```bash
pip install -r requirements.txt
python scripts/generate-qr.py
```

No edites los SVG a mano: se regeneran y el workflow los commitea. Un cambio en el generador, en `requirements.txt` o en el logo dispara la regeneración automática.

## 11. Solución de problemas

- **`pnpm run test:e2e` falla al arrancar**: instala Chromium (`pnpm exec playwright install chromium`) y confirma que el puerto 4173 esté libre.
- **El build falla por Node**: verifica `node -v` contra `>=22.22.2`; pnpm avisa si la versión no coincide.
- **Cambios que no aparecen en producción**: revisa que Pages publique desde `gh-pages` y que el workflow `deploy.yml` haya terminado en `main`.
- **El QR no se actualiza**: el workflow solo se dispara con los `paths` indicados; usa `workflow_dispatch` para forzarlo.
- **Enlaces del portafolio**: el portafolio se sirve en `/portfolio/`; no lo mezcles con la `base` de este repositorio.
