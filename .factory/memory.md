# Memoria de moises-gretings

Decisiones, convenciones y aprendizajes que cualquier agente futuro debe conocer.
Agrega entradas cortas y fechadas; no borres las de otros salvo que ya no sean ciertas.

- 2026-12-18 — Producto: página estática mínima que muestra un saludo a Moises y se publica
  en GitHub Pages. Definición completa en `docs/vision.md`.
- 2026-12-18 — Stack decidido: HTML/CSS estático sin build ni dependencias; despliegue con
  GitHub Actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`) al hacer push
  a `main`.
- 2026-12-18 — Es un sitio de *proyecto*: URL base `https://moibaldenegro.github.io/moises-gretings/`.
  Usar rutas relativas para assets para no romper el subdirectorio.
- 2026-12-18 — Planificación (#2): arquitectura, backlog y `feature_list.json` creados. Features
  F1 index.html, F2 styles.css, F3 pages.yml, F4 README.md (todas p0, constructor).
- 2026-12-18 — Requisito humano único fuera del código: activar Settings → Pages → Source:
  GitHub Actions antes del primer despliegue.
- 2026-12-18 — F1 implementada (#3): `index.html` raíz con `<h1>Hola, Moises</h1>` y
  `<link rel="stylesheet" href="./styles.css">`. Suite de tests propia sin dependencias:
  `./init.sh` → `node --test tests/` (archivo `tests/index.test.mjs`). Node 26 y Python 3.11
  disponibles en la máquina; Git Bash en `C:\Program Files\Git\bin\bash.exe`.
- 2026-12-18 — F2 implementada (#4): `styles.css` con `box-sizing: border-box` universal,
  tarjeta `<main>` centrada (`max-width: 44rem`, `margin: 0 auto`), tipografía del sistema,
  `font-size` base `clamp(1rem … 1.125rem)`, `clamp()` para padding/tamaños y `overflow-wrap:
  break-word`; modo oscuro vía `prefers-color-scheme`. Sin `@import`, `@font-face` ni URLs.
  Tests nuevos en `tests/styles.test.mjs` (6 pruebas estáticas). Verificado con Chrome headless
  (CDP) a 375x812 y 1280x800: `scrollWidth == innerWidth` (375/375 y 1280/1280), sin recursos
  externos y fuente base 16.1px / 18px. El script de verificación fue temporal y se borró.
- 2026-12-18 — F3 implementada (#5): `.github/workflows/pages.yml` con `push` a `main` +
  `workflow_dispatch`, permisos `contents: read` / `pages: write` / `id-token: write`,
  `concurrency: {group: pages, cancel-in-progress: false}` y job `deploy` en `ubuntu-latest`
  con `checkout@v4`, `configure-pages@v5`, `upload-pages-artifact@v3` (`path: '.'`) y
  `deploy-pages@v4` (`id: deployment`) en environment `github-pages` con `url` del step.
  Tests estáticos en `tests/workflow.test.mjs` (6 pruebas). YAML validado con PyYAML.
  Suite total: 17 pruebas en verde con `./init.sh`. La verificación real (workflow verde y
  URL 200) solo ocurre tras el push de la fábrica y con Pages configurado en GitHub Actions.
- 2026-12-18 — F4 implementada (#6): `README.md` breve en español con qué es la página, URL
  pública, uso local (abrir `index.html` o `python -m http.server 8000`) y publicación
  (push a `main` + Source: GitHub Actions). Tests estáticos en `tests/readme.test.mjs`
  (5 pruebas). Suite total: 22 en verde con `./init.sh`.
- 2026-12-18 — Planificación (#7): revisión contra `docs/vision.md`. MVP implementado y 22/22
  tests verdes; `productionReady: false` porque el README no explica cómo probar y el
  despliegue público no está verificado. Backlog: F5 README/tests (docs, p1), F6 verificación
  end-to-end de la URL pública (chore, p1), F7 tests en CI (chore, p2). El artefacto de Pages
  publica la raíz completa (docs/tests/init.sh/feature_list.json); aceptado, no es bug.
- 2026-12-18 — El README tiene un límite duro de 60 líneas (`tests/readme.test.mjs`); al
  añadir la sección de tests hay que respetarlo. `node --test tests/` no requiere
  `npm install`.
- 2026-12-18 — F5 implementada (#8): sección "Tests" en `README.md` (32 líneas en total) que
  documenta `./init.sh` ≡ `node --test tests/`, Node 20+ y que no hace falta `npm install`.
  Se añadió una 6.ª prueba a `tests/readme.test.mjs` que la valida. Suite total: 23 en verde.
  `feature_list.json` marca F5 como `done`. Quedan F6 (verificar URL pública) y F7 (tests en CI).
- 2026-12-18 — F6 verificada (#9): el despliegue público funciona. `GET` a
  `https://moibaldenegro.github.io/moises-gretings/` → HTTP 200; el HTML contiene "Moises" y
  `styles.css`. Chrome headless (CDP) a 375x812 y 1280x800: `scrollWidth == innerWidth`
  (375/375 y 1280/1280), sin scroll horizontal ni recursos externos. Script temporal en
  Node que cierra el navegador en `finally`; se borró y no quedaron procesos vivos.
  `feature_list.json` marca F6 como `done`. Solo queda F7 (tests en CI, p2) del backlog.
- 2026-12-18 — Nota técnica: Chrome headless en Windows puede dejar procesos "zombie" visibles
  en WMI tras `Browser.close`; verificar con `Get-Process chrome` (no solo `Get-CimInstance`)
  y matar el árbol con `taskkill /F /T /PID` antes de cerrar la corrida.
- 2026-12-18 — F7 implementada (#10): `.github/workflows/tests.yml` con triggers `push` y
  `pull_request`, `permissions: contents: read`, job `test` en `ubuntu-latest` con
  `actions/checkout@v4`, `actions/setup-node@v4` (`node-version: 20`) y `node --test tests/`
  sin `npm install`. `pages.yml` intacto. 4 tests estáticos nuevos al final de
  `tests/workflow.test.mjs`; suite total 27 en verde y YAML validado con PyYAML.
  `feature_list.json` marca F7 como `done`; backlog sin pendientes.
- 2026-12-18 — Planificación (#11): revisión final contra docs/vision.md. MVP completo, 27/27 tests verdes, URL pública HTTP 200 con 'Moises' y styles.css. Producto marcado productionReady: true; backlog vacío y sin issues nuevos. docs/architecture.md y docs/backlog.md actualizados.
- 2026-12-18 (#12). npm test usa tests/run.mjs para cargar tests/*.test.mjs en un proceso compatible con Node 20+. El aislamiento predeterminado produjo spawn EPERM en esta sesión.

- 2026-12-18 (#13). MVP completo. npm test pasó 27/27. HTML y CSS públicos idénticos a los locales (HTTP 200). Backlog vacío. productionReady sigue en true.
