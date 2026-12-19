# Visión del producto — moises-gretings

## Problema

Moises quiere una página web mínima de prueba, publicada y accesible desde internet, que
sirva como primer despliegue de extremo a extremo (repo → build/publicación → GitHub Pages).
No hay un problema de negocio detrás: el objetivo es validar el flujo de publicación y
tener una URL pública que muestre un saludo.

## Usuarios

- **Primario:** Moises, autor y dueño del repositorio. La usa para verificar que el pipeline
  de publicación funciona y como página personal trivial.
- **Secundario:** cualquier persona con el enlace, que solo verá el saludo. No hay roles,
  cuentas ni permisos.

## Alcance del MVP (verificable)

Cada punto debe poder comprobarse abriendo la URL pública o revisando el repo:

1. Existe una página estática en la raíz del sitio publicable (`index.html`).
2. Al abrir la URL de GitHub Pages se muestra, de forma legible, un saludo dirigido a
   Moises (texto que incluya "Moises"; p. ej. "Hola, Moises 👋" — sin emojis si se prefiere,
   pero el nombre debe aparecer).
3. La página se ve correctamente en escritorio y en móvil (diseño responsive básico, sin
   scroll horizontal ni texto cortado).
4. El despliegue a GitHub Pages es automático al hacer push a `main` (workflow de GitHub
   Actions que publica el sitio), sin pasos manuales.
5. El sitio publicado responde HTTP 200 en la URL del proyecto y no depende de recursos
   externos que puedan romperse (sin CDNs obligatorios).
6. El repositorio incluye un README breve que explica qué es y cómo se publica.

## Fuera de alcance

- Backend, base de datos, autenticación o formularios.
- Contenido dinámico, personalización por usuario o internacionalización.
- Múltiples páginas, blog, portfolio o secciones de navegación.
- Analítica, cookies, SEO avanzado o dominio propio.
- Framework de UI o bundler: no se requiere build para un saludo estático (ver Supuestos).

## Supuestos

- **Sitio de proyecto, no de usuario:** la URL será
  `https://moibaldenegro.github.io/moises-gretings/`. Cualquier ruta absoluta a assets debe
  tener en cuenta el subdirectorio `/moises-gretings/` (o usar rutas relativas).
- **Stack:** HTML + CSS estático (y JS solo si hace falta), sin build ni dependencias. Es lo
  más simple y robusto para este MVP; no se añade Vite/React porque no aporta valor aquí.
- **Publicación:** GitHub Pages servido desde GitHub Actions (artefacto estático), que es el
  método recomendado y evita depender de la configuración "Deploy from a branch".
- **Idioma:** español, ya que el humano escribe en español.
- **Sin secretos:** el despliegue usa el `GITHUB_TOKEN` que provee Actions; no se necesitan
  claves adicionales ni variables en `.env`.
- **Nombre del saludo:** "Moises" (sin tilde, tal como aparece en el repositorio/usuario).

## Stack elegido

- **HTML5 + CSS3** estático (opcionalmente un `styles.css`), sin dependencias ni build.
- **GitHub Actions** con las acciones oficiales de Pages
  (`actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) para
  publicar el contenido estático al hacer push a `main`.
- Sin `package.json` ni `node_modules` para el producto (el proyecto es puramente estático).

## Criterios de éxito

- Al hacer push a `main`, el workflow de Pages termina en verde y publica el sitio.
- La URL `https://moibaldenegro.github.io/moises-gretings/` responde 200 y muestra el saludo
  a Moises.
- La página se ve bien en viewport móvil (~375 px) y escritorio (~1280 px).
- Un recién llegado entiende, leyendo el README, qué es la página y cómo se despliega.
