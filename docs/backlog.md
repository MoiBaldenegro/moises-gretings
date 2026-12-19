# Backlog — moises-gretings

Estado: planificación terminada, implementación pendiente. Orden recomendado (cada issue
cabe en una sesión de constructor y es verificable por un tercero).

## Hecho

- #1 Descubrimiento: `docs/vision.md` con alcance del MVP, stack y criterios de éxito.
- #2 Planificación: `docs/architecture.md`, este backlog y `feature_list.json`.

## Pendiente (orden de ejecución)

1. **Página estática con saludo a Moises** (`index.html`) — p0, constructor.
   - `index.html` en la raíz, HTML5 semántico, `<meta name="viewport">`, `<title>`, y un
     `<main>` con texto que incluya "Moises" (p. ej. "Hola, Moises").
   - Enlaza `styles.css` con ruta relativa.
   - Verificación: abrir `index.html` o `python -m http.server` y ver el saludo; comprobar
     con búsqueda de texto que aparece "Moises" y que no hay rutas absolutas `/...`.

2. **Estilos responsive sin dependencias** (`styles.css`) — p0, constructor.
   - CSS sin fuentes/imágenes externas, centrado legible, `box-sizing: border-box`,
     `max-width` y adaptación a ~375 px y ~1280 px; sin scroll horizontal ni texto cortado.
   - Verificación: abrir en viewport 375×812 y 1280×800 (DevTools o captura), sin scroll
     horizontal (`document.documentElement.scrollWidth <= innerWidth`).

3. **Workflow de despliegue a GitHub Pages** (`.github/workflows/pages.yml`) — p0,
   constructor.
   - Trigger `push` a `main` (y opcional `workflow_dispatch`).
   - Permisos `contents: read`, `pages: write`, `id-token: write`.
   - `concurrency` grupo `pages`, `cancel-in-progress: false`.
   - Acciones `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` con
     `path: '.'`, `actions/deploy-pages@v4` en environment `github-pages`.
   - Verificación: YAML válido y con esos campos; tras push a `main` el workflow termina en
     verde y la URL del proyecto responde HTTP 200.

4. **README breve** (`README.md`) — p0, constructor.
   - Explica qué es la página, la URL pública
     `https://moibaldenegro.github.io/moises-gretings/`, cómo verla en local (abrir
     `index.html` o servidor estático) y cómo se publica (push a `main` + Source GitHub
     Actions en Settings → Pages).
   - Verificación: leer el README y comprobar que contiene esos cuatro puntos.

## Publicación (verificación final, tras el constructor)

- Configurar en GitHub *Settings → Pages → Source: GitHub Actions* (requiere humano con
  permisos del repo; no se puede hacer desde el código).
- Hacer push a `main` y comprobar workflow verde + URL 200 + responsive.
