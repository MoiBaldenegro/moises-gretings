# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado (2026-12-18, issue #9, rol constructor): F6 verificada y `done`. El despliegue
  público funciona end-to-end:
  - `GET https://moibaldenegro.github.io/moises-gretings/` → HTTP 200.
  - El HTML servido contiene "Moises" y `<link rel="stylesheet" href="./styles.css">`.
  - Chrome headless (CDP) a 375x812: `scrollWidth=375 <= innerWidth=375`; a 1280x800:
    `scrollWidth=1280 <= innerWidth=1280`. Sin scroll horizontal, sin recursos externos.
- Verificación hecha con un script temporal (Node + Chrome headless `--remote-debugging-port`),
  cerrando el navegador en `finally`; script y procesos eliminados al terminar.
- Suite `./init.sh` en verde: 23/23 pruebas. `feature_list.json` marca F6 como `done`.
- `productionReady`: el MVP está publicado y verificado; solo queda F7 (tests en CI, p2,
  opcional) del backlog.
- Siguiente paso concreto: implementar F7 / issue #10
  (`.github/workflows/tests.yml` que corre `node --test tests/` en push y pull_request,
  Node 20+, `permissions: contents: read`, sin `npm install`, con test estático).
- Nota: el artefacto de Pages sube la raíz (`path: '.'`) y publica también `docs/`, `tests/`,
  `init.sh` y `feature_list.json`; no rompe el sitio ni expone secretos. Limpiarlo no es
  necesario para el MVP.
