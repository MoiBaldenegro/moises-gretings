# Backlog — moises-gretings

Estado al 2026-12-18 (#13). MVP completo y publicado. `productionReady: true`.
Sin errores conocidos ni issues p0 abiertos según la información recibida.

## Hecho

- #1 Descubrimiento: `docs/vision.md` con alcance del MVP, stack y criterios de éxito.
- #2 Planificación: `docs/architecture.md`, este backlog y `feature_list.json`.
- #3 F1: `index.html` con saludo a Moises (5 tests).
- #4 F2: `styles.css` responsive y accesible (6 tests).
- #5 F3: `.github/workflows/pages.yml` de despliegue a Pages (6 tests).
- #6 F4: `README.md` con qué es, URL pública, uso local y publicación (5 tests).
- #7 Planificación: revisión del producto contra `docs/vision.md` y backlog actualizado.
- #8 F5: README documenta `./init.sh`, `node --test tests/`, Node 20+ y que no hace falta
  `npm install` (6 tests de README).
- #9 F6: verificación end-to-end de la URL pública (HTTP 200, "Moises", responsive).
- #10 F7: `.github/workflows/tests.yml` en push/pull_request con `actions/setup-node@v4`
  (Node 20), `permissions: contents: read` y `node --test tests/` sin `npm install`;
  4 tests estáticos nuevos.
- #11 Planificación: revisión final contra `docs/vision.md`. MVP completo, 27/27 tests en
  verde, README con install/run/test y URL pública HTTP 200 con "Moises" y `styles.css`.
  Producto marcado production-ready; sin issues nuevos.

- #12 Se añadió `npm test` y se documentó en el README.
- #13 Pasaron las 27 pruebas con `npm test`. El HTML y el CSS públicos respondieron
  HTTP 200 y coincidieron byte por byte con los archivos locales. La revisión visual
  de #9 cubre móvil y escritorio. El README explica requisitos, ejecución y pruebas.

## Pendiente (orden de ejecución)

Nada pendiente en el backlog.

## Publicación (requisito humano, ya documentado)

- Configurar en GitHub *Settings → Pages → Build and deployment → Source: GitHub Actions*
  (requiere humano con permisos del repo; no se puede hacer desde el código).
- Tras el push a `main`: workflow verde + URL 200 + responsive (cubierto por F6).

## Notas / fuera del MVP

- El artefacto de Pages sube la raíz (`path: '.'`), así que también publica `docs/`, `tests/`,
  `init.sh` y `feature_list.json`. No rompe el sitio ni expone secretos; si se quiere un
  artefacto limpio habría que mover el sitio a `site/` o excluir archivos. No es necesario
  para el MVP.
