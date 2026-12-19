# Arquitectura — moises-gretings

## Resumen

Sitio estático de una sola página que muestra un saludo a Moises y se publica en GitHub Pages
como sitio de proyecto (`https://moibaldenegro.github.io/moises-gretings/`). Sin build, sin
framework y sin dependencias de runtime. El alcance del MVP de `docs/vision.md` está
implementado, documentado y verificado en producción (ver `docs/backlog.md`).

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
   se publica (push a `main`) y cómo correr los tests (`./init.sh` → `node --test tests/`).
5. **Tests (`tests/` + `init.sh`)**: suite estática sin dependencias que corre con el runner
   integrado de Node (`node --test`). Verifica `index.html`, `styles.css`, `README.md` y los
   workflows de Pages y de CI (`.github/workflows/tests.yml`). No es parte del sitio
   publicado, pero se sirve junto a él porque el artefacto de Pages sube la raíz (`path: '.'`).
6. **CI (`.github/workflows/tests.yml`)**: corre `node --test tests/` en `push` y
   `pull_request` con `actions/setup-node@v4` (Node 20), permisos `contents: read` y sin
   `npm install`.

## Stack

- HTML5 + CSS3 estático. JS no es necesario; no se añade.
- El sitio funciona sin instalar paquetes. `package.json` solo define el comando de pruebas.
- Tests: Node 20+ (`node --test`), sin dependencias externas. Tanto `npm test` como
  `./init.sh` ejecutan la suite completa.
- GitHub Actions con acciones oficiales de Pages.

## Estructura de archivos

```
moises-gretings/
├── package.json
├── index.html
├── styles.css
├── README.md
├── init.sh               (corre la suite: node --test tests/)
├── feature_list.json     (backlog del arnés)
├── tests/
│   ├── run.mjs           (carga los archivos *.test.mjs en un solo proceso)
│   ├── index.test.mjs
│   ├── styles.test.mjs
│   ├── readme.test.mjs
│   └── workflow.test.mjs
├── .github/
│   └── workflows/
│       ├── pages.yml
│       └── tests.yml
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
- **Tests**. Ejecutar `npm test` desde la raíz con Node 20+ y npm. Usa `tests/run.mjs`
  para evitar el error `spawn EPERM` en entornos con restricciones. En Bash,
  `./init.sh` ejecuta `node --test tests/` como en CI. La suite tiene 27
  comprobaciones y no necesita `npm install`. Corre automáticamente en CI en `push` y
  `pull_request` (`.github/workflows/tests.yml`):
  - `tests/index.test.mjs`: `index.html` existe, es HTML5 en español, tiene viewport, saludo
    con "Moises", enlace relativo a `styles.css` y ningún recurso externo.
  - `tests/styles.test.mjs`: `styles.css` enlazado, sin recursos externos, `box-sizing`,
    contenedor centrado con `max-width`, texto base >= 16 px y responsive sin scroll.
  - `tests/readme.test.mjs`: README breve, qué es, URL pública, uso local y publicación.
  - `tests/workflow.test.mjs`: triggers, permisos, concurrency, environment y acciones
    oficiales de Pages en orden; además valida triggers (`push`/`pull_request`), permisos,
    `actions/setup-node` con Node 20+ y `node --test tests/` sin `npm install` en `tests.yml`.
- **Verificación end-to-end (hecha)**: el workflow de Pages termina en verde y
  `https://moibaldenegro.github.io/moises-gretings/` responde HTTP 200 con el saludo
  "Moises" y `styles.css`, sin scroll horizontal a 375x812 ni 1280x800 (re-verificado en #11).

## Decisiones

- Sin `feature_list` de build: el backlog vive en `docs/backlog.md` y `feature_list.json`.
- Sin secretos: el despliegue usa `GITHUB_TOKEN` de Actions.
- Idioma del contenido y de los docs: español.
- El nombre se escribe "Moises" (sin tilde).
