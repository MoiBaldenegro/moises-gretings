# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado: F1, F2 y F3 hechas (issues #3, #4 y #5). `index.html` y `styles.css` en la raíz, y
  `.github/workflows/pages.yml` con `push` a `main` + `workflow_dispatch`, permisos
  `contents: read` / `pages: write` / `id-token: write`, `concurrency` grupo `pages` con
  `cancel-in-progress: false`, y job `deploy` en `ubuntu-latest` usando `actions/checkout@v4`,
  `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` (`path: '.'`) y
  `actions/deploy-pages@v4` (`id: deployment`) en environment `github-pages` con la `url` del
  step. `feature_list.json` marca F1, F2 y F3 como `done`.
- Tests: `./init.sh` corre `node --test tests/` con 17 comprobaciones (5 de
  `tests/index.test.mjs` + 6 de `tests/styles.test.mjs` + 6 de `tests/workflow.test.mjs`). En
  verde. El YAML se validó además con PyYAML.
- Verificación real pendiente: tras el push a `main`, comprobar que el workflow de Actions
  termina en verde y que https://moibaldenegro.github.io/moises-gretings/ responde HTTP 200.
  Requiere que un humano haya configurado Settings → Pages → Source: GitHub Actions.
- Siguiente paso: F4 `feature_list.json` (issue #6): crear `README.md` con qué es la página,
  la URL pública, cómo verla en local y cómo se publica.
- Nota para publicación: sin Source: GitHub Actions el job `deploy-pages` falla; es el único
  requisito humano fuera del código.
