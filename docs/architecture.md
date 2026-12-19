# Arquitectura — moises-gretings

## Resumen

Sitio estático de una sola página que muestra un saludo a Moises y se publica en GitHub Pages
como sitio de proyecto (`https://moibaldenegro.github.io/moises-gretings/`). Sin build, sin
framework y sin dependencias de runtime. Cumple el alcance del MVP de `docs/vision.md`.

## Componentes

1. **Página (`index.html`)**: documento HTML5 semántico con `<meta name="viewport">`, un
   `<main>` con el saludo (texto que incluye "Moises") y enlace al `styles.css` con ruta
   relativa (`./styles.css`).
2. **Estilos (`styles.css`)**: CSS3 sin fuentes ni imágenes externas. Layout flexible y
   centrado que se adapta a ~375 px (móvil) y ~1280 px (escritorio) sin scroll horizontal.
   Usa `max-width`, `clamp()` o media queries y `box-sizing: border-box`.
3. **Despliegue (`.github/workflows/pages.yml`)**: workflow de GitHub Actions que publica el
   contenido estático de la raíz como artefacto de Pages.
4. **Documentación (`README.md`)**: qué es la página, URL pública, cómo verla en local y cómo
   se publica (push a `main`).

## Stack

- HTML5 + CSS3 estático. JS no es necesario; no se añade.
- Sin `package.json`, sin `node_modules`, sin bundler, sin CDNs ni recursos externos.
- GitHub Actions con acciones oficiales de Pages.

## Estructura de archivos

```
moises-gretings/
├── index.html
├── styles.css
├── README.md
├── .github/
│   └── workflows/
│       └── pages.yml
├── docs/
│   ├── vision.md
│   ├── architecture.md
│   └── backlog.md
└── .factory/            (metadatos de la fábrica, no se publica en el artefacto)
```

El artefacto que se sube a Pages es la raíz del repositorio; no debe incluir `docs/`,
`.factory/` ni `.git/` si se quiere un artefacto limpio. Opción recomendada: subir un
directorio `site/` o usar `path: .` y aceptar que solo importan `index.html` y `styles.css`
(si se usa `path: .` hay que excluir `.git`; la acción `upload-pages-artifact` ya ignora
`.git` y `.github`, pero publicaría `docs/` y `.factory/`). Para mantener el MVP simple y
verificable se publica la raíz con `path: '.'`; los archivos extra no rompen el sitio.

## Flujo de despliegue (GitHub Actions)

Workflow `.github/workflows/pages.yml`:

- **Triggers**: `push` a la rama `main` y `workflow_dispatch` (opcional, permite relanzar a
  mano sin cambiar el flujo automático).
- **Permisos**:
  - `contents: read`
  - `pages: write`
  - `id-token: write`
- **Concurrency**: grupo `pages`, `cancel-in-progress: false` (no cancelar un despliegue en
  curso a mitad de publicación).
- **Jobs**: un único job `deploy` en `ubuntu-latest`:
  1. `actions/checkout@v4`
  2. `actions/configure-pages@v5`
  3. `actions/upload-pages-artifact@v3` con `path: '.'`
  4. `actions/deploy-pages@v4` (en un `environment` llamado `github-pages`, con
     `url: ${{ steps.deployment.outputs.page_url }}`).

Requisito de repositorio (una sola vez, humano): en *Settings → Pages → Build and deployment*
seleccionar **Source: GitHub Actions**. Sin eso el despliegue falla con error de Pages no
configurado.

## Rutas relativas y subdirectorio

El sitio se sirve en `/moises-gretings/`, no en la raíz del dominio. Por eso:

- Todos los assets se referencian con rutas relativas: `./styles.css`, `styles.css` o
  `./`; nunca `/styles.css`.
- No se usan `base href` ni rutas absolutas.
- Cualquier enlace interno debe ser relativo a la página actual.

## Cómo correr y probar

No hay build ni servidor de desarrollo obligatorio.

- **Ver en local**: abrir `index.html` en el navegador, o servir la carpeta con
  `python -m http.server 8000` y visitar `http://localhost:8000/`. (Si se levanta un
  servidor para una prueba, cerrarlo al terminar la prueba.)
- **Verificación estática** (sin dependencias):
  - `index.html` existe y contiene "Moises" y `<meta name="viewport"`.
  - `styles.css` existe y `index.html` lo enlaza con ruta relativa (no empieza por `/`).
  - `.github/workflows/pages.yml` existe y contiene los triggers, permisos y las tres
    acciones oficiales de Pages.
  - `README.md` existe y menciona la URL pública y cómo se publica.
- **Verificación end-to-end (humana/tercero)**: tras push a `main`, comprobar que el workflow
  de Actions termina en verde y que `https://moibaldenegro.github.io/moises-gretings/`
  responde HTTP 200 y muestra el saludo en escritorio (~1280 px) y móvil (~375 px).

## Decisiones

- Sin `feature_list` de build: el backlog vive en `docs/backlog.md` y `feature_list.json`.
- Sin secretos: el despliegue usa `GITHUB_TOKEN` de Actions.
- Idioma del contenido y de los docs: español.
- El nombre se escribe "Moises" (sin tilde).
