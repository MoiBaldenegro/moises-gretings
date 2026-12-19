# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado (2026-12-18, issue #7, rol planificador): MVP implementado (F1–F4, issues #3–#6).
  `./init.sh` en verde con 22/22 pruebas. No hay bugs conocidos ni tareas p0 de código.
- Documentación actualizada: `docs/architecture.md` refleja los tests (`tests/` + `init.sh`,
  Node 20+, 22 pruebas) y el estado real; `docs/backlog.md` reescrito con hecho y pendiente;
  `feature_list.json` con F5, F6 y F7 en `pending`.
- `productionReady: false` por dos motivos: el README no explica cómo probar (solo cómo
  correr) y el despliegue público nunca se verificó.
- Siguiente paso concreto: implementar F5 (sección "Tests" en README con `./init.sh` y
  `node --test tests/`, sin pasar de 60 líneas) y después F6 (GET a la URL pública → 200 +
  "Moises" + responsive a 375/1280 con Chrome headless, dejando constancia aquí).
- F6 puede terminar `needs-human` si Pages no está configurado: el único ajuste humano es
  Settings → Pages → Build and deployment → Source: GitHub Actions.
- F7 (CI de tests, p2) es opcional: `.github/workflows/tests.yml` con `node --test tests/`.
- Nota: el artefacto de Pages sube la raíz (`path: '.'`) y publica también `docs/`, `tests/`,
  `init.sh` y `feature_list.json`; no rompe el sitio ni expone secretos. Limpiarlo no es
  necesario para el MVP.
