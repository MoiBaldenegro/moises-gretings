# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado: F1 hecha (issue #3). `index.html` en la raíz con HTML5, `lang="es"`, charset UTF-8,
  viewport, `<title>`, `<main><h1>Hola, Moises</h1>` y `<link rel="stylesheet" href="./styles.css">`.
  Sin rutas absolutas ni recursos externos. `feature_list.json` marca F1 como `done`.
- Tests: `./init.sh` corre `node --test tests/` (5 comprobaciones estáticas de F1). En verde.
  Verificado además sirviendo con `python -m http.server` (HTTP 200 y saludo presente).
- `styles.css` todavía NO existe: F2 (issue #4) lo crea. El enlace ya está listo y es relativo.
- Siguiente paso: implementar F2 `styles.css` responsive (issue #4), luego F3 workflow Pages
  (#5) y F4 README (#6).
- Nota para publicación: un humano debe seleccionar Settings → Pages → Source: GitHub Actions;
  después un push a `main` publica en https://moibaldenegro.github.io/moises-gretings/.
