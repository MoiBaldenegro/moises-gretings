# moises-gretings

## Qué es

Página estática mínima que muestra un saludo a Moises (`index.html` y `styles.css`), sin build ni dependencias, publicada en GitHub Pages como sitio de proyecto.

## Ver la página

- **En línea:** https://moibaldenegro.github.io/moises-gretings/
- **En local:** abre `index.html` en el navegador o sirve la carpeta:

  ```bash
  python -m http.server 8000
  ```

  y visita http://localhost:8000/.

## Publicación

Cada push a `main` ejecuta `.github/workflows/pages.yml` y publica la raíz del repositorio en GitHub Pages (también se puede lanzar a mano con `workflow_dispatch`).

Requisito único de configuración (una vez): en GitHub, **Settings → Pages → Build and deployment → Source: GitHub Actions**.
