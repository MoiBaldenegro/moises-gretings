# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado: F1, F2, F3 y F4 hechas (issues #3, #4, #5 y #6). `index.html`, `styles.css`,
  `README.md` y `.github/workflows/pages.yml` completos. `feature_list.json` marca las cuatro
  features como `done`.
- README.md: explica qué es la página, URL pública
  https://moibaldenegro.github.io/moises-gretings/, cómo verla en local (abrir `index.html` o
  `python -m http.server 8000`) y cómo se publica (push a `main` + Settings → Pages →
  Build and deployment → Source: GitHub Actions).
- Tests: `./init.sh` corre `node --test tests/` con 22 comprobaciones (5 index + 5 readme +
  6 styles + 6 workflow). En verde.
- Verificación real pendiente: tras el push a `main`, comprobar que el workflow de Actions
  termina en verde y que https://moibaldenegro.github.io/moises-gretings/ responde HTTP 200.
  Requiere que un humano haya configurado Settings → Pages → Source: GitHub Actions.
- Siguiente paso: no hay features pendientes en `feature_list.json`; queda la verificación
  real del despliegue por un humano.
- Nota para publicación: sin Source: GitHub Actions el job `deploy-pages` falla; es el único
  requisito humano fuera del código.
