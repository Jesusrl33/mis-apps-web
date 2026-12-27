# Web de Apps locales (portfolio y descargas)

Página estática española (con selector ES/EN) que presenta las aplicaciones y enlaza sus descargas. No tiene backend, cuentas, cookies de seguimiento ni anuncios en esta primera versión.

## Cómo publicarla gratis

### Opción A: GitHub Pages (recomendada para empezar)

1. Crea un repositorio público llamado `mis-apps-web` y sube el contenido de esta carpeta.
2. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, elige `main` y la carpeta raíz.
3. La web quedará en `https://jesusrl33.github.io/mis-apps-web/`.
4. Cambia el enlace de descarga en `projects.js` por la URL pública de tu Release (ZIP portable).

### Opción B: Cloudflare Pages

1. En el panel de Cloudflare: **Workers & Pages → Create → Pages → Upload assets**.
2. Sube esta carpeta tal cual.
3. Te dará una dirección `*.pages.dev` gratuita, con analítica opcional sin cookies.

## Dominio propio (sin servidor)

Un dominio propio no obliga a contratar hosting: se compra el nombre y se apunta por DNS a GitHub Pages o Cloudflare Pages.

- En GitHub Pages: Settings → Pages → Custom domain; el registrador pedirá registros CNAME/A según indique GitHub.
- En Cloudflare: si el dominio está en Cloudflare, Pages se conecta casi solo.

## Añadir un proyecto (sin base de datos)

Las tarjetas se generan desde **`projects.js`**: para añadir una aplicación basta con duplicar un objeto de la lista, poner sus textos (es/en), su captura en `assets/` y la URL de descarga de su Release. No hay que tocar `index.html` salvo para cambiar textos generales.

Sobre el acceso de administrador: una web estática no puede tener una clave segura (cualquier clave en el navegador sería visible). Por eso esta base es deliberadamente simple: se edita el archivo y se publica con git. Si en el futuro quieres edición desde el navegador, opciones reales serían un CMS conectado a GitHub (por ejemplo Decap) o un backend propio; no una contraseña falsa en JavaScript.

## Tema claro/oscuro

El botón del encabezado alterna entre el tema claro y un tema oscuro retro azul (inspirado en el CRT de la app). La elección se recuerda en el navegador y, si es la primera visita, se respeta `prefers-color-scheme` del sistema.

## Inglés

El selector ES/EN está en `script.js` (diccionario `TEXTOS`). La página se guarda en español por defecto; el botón EN cambia los textos principales sin recargar.
