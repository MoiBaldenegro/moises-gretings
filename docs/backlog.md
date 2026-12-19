# Backlog — moises-gretings

Estado (2026-12-18, revisión #7): MVP implementado y suite en verde (22/22 con `./init.sh`).
No quedan bugs conocidos ni tareas p0 de código. Pendientes: documentar los tests en el
README, verificar el despliegue público y (opcional) correr los tests en CI. El producto
**no** se marca `productionReady` todavía porque el README no explica cómo probar y el
despliegue en vivo no está verificado.

## Hecho

- #1 Descubrimiento: `docs/vision.md` con alcance del MVP, stack y criterios de éxito.
- #2 Planificación: `docs/architecture.md`, este backlog y `feature_list.json`.
- #3 F1: `index.html` con saludo a Moises (5 tests).
- #4 F2: `styles.css` responsive y accesible (6 tests).
- #5 F3: `.github/workflows/pages.yml` de despliegue a Pages (6 tests).
- #6 F4: `README.md` con qué es, URL pública, uso local y publicación (5 tests).
- #7 Planificación: revisión del producto contra `docs/vision.md` y backlog actualizado.

## Pendiente (orden de ejecución)

1. **F5 — README: documentar cómo correr los tests** — docs, p1, constructor.
   - Añadir una sección breve "Tests" al `README.md` que explique `./init.sh`
     (equivale a `node --test tests/`), el requisito de Node 20+ y que no hace falta
     `npm install`.
   - Mantener el README breve (<= 60 líneas, límite que ya valida `tests/readme.test.mjs`).
   - Verificación: el README menciona `./init.sh` y `node --test`; `./init.sh` sigue en
     verde; los 5 tests de `tests/readme.test.mjs` pasan.
   - Motivo: el checklist production-ready exige que el README explique instalar, correr y
     probar; hoy solo explica correr.

2. **F6 — Verificar el despliegue público end-to-end** — chore, p1, constructor.
   - Hacer `GET https://moibaldenegro.github.io/moises-gretings/` y comprobar HTTP 200 y que
     el cuerpo incluye "Moises" (y referencia a `styles.css`).
   - Revisar responsive con Chrome headless (CDP) a 375x812 y 1280x800: sin scroll horizontal
     (`scrollWidth <= innerWidth`) y sin recursos externos.
   - Dejar constancia del resultado en `.factory/handoff.md` (y, si aplica, corregir lo que
     falle).
   - Verificación: 200 + "Moises" en el HTML servido + `scrollWidth <= innerWidth` en ambos
     viewports.
   - Si el sitio devuelve 404/503 porque Pages no está configurado, terminar `needs-human`
     indicando exactamente Settings → Pages → Build and deployment → Source: GitHub Actions
     (no hay forma de hacerlo desde el código ni con `gh`).

3. **F7 — Correr los tests en CI** — chore, p2, constructor.
   - Añadir `.github/workflows/tests.yml` que se dispare en `push` y `pull_request` y ejecute
     `node --test tests/` con Node 20+ (sin `npm install`).
   - Permisos mínimos (`contents: read`), sin tocar el workflow de Pages.
   - Verificación: YAML válido; test estático nuevo en `tests/workflow.test.mjs` (o archivo
     aparte) que compruebe triggers, `runs-on`, setup de Node y el comando `node --test`.
   - Motivo: hoy los tests solo corren si alguien los lanza a mano.

## Publicación (requisito humano, ya documentado)

- Configurar en GitHub *Settings → Pages → Build and deployment → Source: GitHub Actions*
  (requiere humano con permisos del repo; no se puede hacer desde el código).
- Tras el push a `main`: workflow verde + URL 200 + responsive (cubierto por F6).

## Notas / fuera del MVP

- El artefacto de Pages sube la raíz (`path: '.'`), así que también publica `docs/`, `tests/`,
  `init.sh` y `feature_list.json`. No rompe el sitio ni expone secretos; si se quiere un
  artefacto limpio habría que mover el sitio a `site/` o excluir archivos. No es necesario
  para el MVP.
