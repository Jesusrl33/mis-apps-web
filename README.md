# Web de Apps locales (portfolio y descargas)

Página estática española (con selector ES/EN) que presenta las aplicaciones y enlaza sus descargas. No tiene backend, cuentas, cookies de seguimiento ni anuncios en esta primera versión.

## Cómo publicarla gratis

### Opción A: GitHub Pages (recomendada para empezar)

1. Crea un repositorio público llamado `mis-apps-web` y sube el contenido de esta carpeta.
2. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, elige `main` y la carpeta raíz.
3. La web quedará en `https://jesusrl33.github.io/mis-apps-web/`.
4. Cambia el enlace de descarga de `index.html` por la URL pública de tu Release (ZIP portable).

### Opción B: Cloudflare Pages

1. En el panel de Cloudflare: **Workers & Pages → Create → Pages → Upload assets**.
2. Sube esta carpeta tal cual.
3. Te dará una dirección `*.pages.dev` gratuita, con analítica opcional sin cookies.

## Dominio propio (sin servidor)

Un dominio propio no obliga a contratar hosting: se compra el nombre y se apunta por DNS a GitHub Pages o Cloudflare Pages.

- En GitHub Pages: Settings → Pages → Custom domain; el registrador pedirá registros CNAME/A según indique GitHub.
- En Cloudflare: si el dominio está en Cloudflare, Pages se conecta casi solo.

## Qué tocar para una nueva versión

- Sustituye `assets/videofactory.png` por una captura actual.
- Actualiza el enlace de descarga y el número de versión en `index.html`.
- Si añades otra aplicación, duplica la tarjeta `.project-card` y mantén el patrón: descripción corta, qué hace, requisitos y botón de descarga.

## Inglés

El selector ES/EN está en `script.js` (diccionario `TEXTOS`). La página se guarda en español por defecto; el botón EN cambia los textos principales sin recargar.
