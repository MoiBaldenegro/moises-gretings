# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado: F1 y F2 hechas (issues #3 y #4). `index.html` en la raíz (HTML5, `lang="es"`, charset,
  viewport, `<title>`, `<main><h1>Hola, Moises</h1>` y `<link rel="stylesheet" href="./styles.css">`)
  y `styles.css` responsive sin recursos externos: `box-sizing: border-box`, contenedor centrado
  `max-width: 44rem`, texto base >= 16px (`clamp`), modo oscuro automático. `feature_list.json`
  marca F1 y F2 como `done`.
- Tests: `./init.sh` corre `node --test tests/` con 11 comprobaciones (5 de `tests/index.test.mjs`
  + 6 de `tests/styles.test.mjs`). En verde.
- Verificación real: Chrome headless a 375x812 y 1280x800 → `document.documentElement.scrollWidth
  == window.innerWidth` (375 y 1280), sin recursos externos, fuente base 16.1px / 18px.
- Siguiente paso: F3 `feature_list.json` (issue #5): crear `.github/workflows/pages.yml`
  (push a `main`, permisos pages/id-token, concurrency `pages`, acciones oficiales, `path: '.'`).
  Después F4 README (issue #6).
- Nota para publicación: un humano debe seleccionar Settings → Pages → Source: GitHub Actions;
  después un push a `main` publica en https://moibaldenegro.github.io/moises-gretings/.
