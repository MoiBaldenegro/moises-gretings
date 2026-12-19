# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado (2026-12-18, issue #8, rol constructor): F5 implementada. `README.md` (32 líneas,
  límite 60) incluye una sección "Tests" que explica `./init.sh` (equivale a
  `node --test tests/`), el requisito de Node 20+ y que no hace falta `npm install`.
- `tests/readme.test.mjs` ahora tiene 6 pruebas (nueva: "indica cómo correr los tests").
  `./init.sh` en verde con 23/23 pruebas. `feature_list.json` marca F5 como `done`.
- `productionReady: false`: ya se documenta instalar/correr/probar, pero el despliegue
  público sigue sin verificarse.
- Siguiente paso concreto: implementar F6 / issue #9 (GET a
  https://moibaldenegro.github.io/moises-gretings/ → 200 + "Moises" + responsive a
  375/1280 con Chrome headless, dejando constancia aquí). Si Pages no está configurado,
  terminar `needs-human` con Settings → Pages → Build and deployment → Source: GitHub Actions.
- F7 / issue #10 (tests en CI) sigue pendiente y es opcional (p2).
- Nota: el artefacto de Pages sube la raíz (`path: '.'`) y publica también `docs/`, `tests/`,
  `init.sh` y `feature_list.json`; no rompe el sitio ni expone secretos. Limpiarlo no es
  necesario para el MVP.
