# Handoff

Estado en que quedó la última corrida y qué sigue. Cada corrida lo reescribe al terminar.

- Estado: planificación hecha (issue #2). `docs/architecture.md` describe componentes, stack
  estático, estructura de archivos, flujo de despliegue a Pages con permisos/concurrency y
  acciones oficiales, nota de rutas relativas para `/moises-gretings/`, y cómo correr/probar.
- Backlog: `docs/backlog.md` y `feature_list.json` con 4 features p0 (F1 saludo index.html,
  F2 estilos responsive, F3 workflow pages.yml, F4 README).
- Siguiente paso: implementar F1–F4 con un constructor (hay issues propuestos en el outbox).
- Nota para publicación: un humano debe seleccionar Settings → Pages → Source: GitHub Actions;
  después un push a `main` publica en https://moibaldenegro.github.io/moises-gretings/.
