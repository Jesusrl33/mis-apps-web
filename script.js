// Idioma de la web (ES/EN). Sin cookies: la elección solo vive en esta sesión
// si el navegador permite localStorage; si no, se aplica al momento.
const TEXTOS = {
  es: {
    skip: "Saltar al contenido", navApps: "Aplicaciones", navHow: "Cómo funciona",
    navFaq: "Preguntas frecuentes",
    navPrivacy: "Privacidad", navSupport: "Apoyar",
    heroEyebrow: "Herramientas pequeñas para Windows",
    heroTitle: "Apps que funcionan en tu ordenador, no en la nube ajena.",
    heroLead: "Descarga, descomprime y úsalas. Sin cuenta, sin subir tus archivos a ningún servidor y sin marcas de agua.",
    heroDownload: "Descargar VIDEOFACTORY", heroHow: "Ver la aplicación",
    heroMeta: "v1.4 beta 1 · Windows 10/11 de 64 bits · ZIP portable de 224 MB · Sin instalación",
    chipLocal: "Local y privado", chipNoAccount: "Sin cuenta",
    chipNoWatermark: "Sin marca de agua", chipSpanish: "En español",
    heroCaption: "VIDEOFACTORY: texto e imágenes convertidos en vídeo en tu propio PC.",
    appsEyebrow: "Descargas", appsTitle: "Aplicaciones disponibles",
    appsIntro: "Cada descarga es independiente: no necesitas registrarte ni instalar nada más.",
    vfTag: "Vídeo · Voz · Subtítulos",
    vfDesc: "Escribe un texto, añade imágenes o GIF y obtén un vídeo 16:9 o 9:16 con voz en español, subtítulos quemados, música opcional y metadatos listos para YouTube.",
    vfFeature1: "Editor ligero por escenas: imagen, movimiento y duración antes de generar.",
    vfFeature2: "Plantillas rápidas y control de movimiento de imágenes.",
    vfFeature3: "Cancelación con progreso real y borrador automático.",
    vfFeature4: "Funciona en local; solo usa internet para generar las voces.",
    vfDownload: "Descargar beta para Windows", vfCode: "Ver notas de la versión",
    downloadMeta: "Versión 1.4 beta 1 · Windows 10/11 de 64 bits · ZIP de 233 MB · SHA256 CF9C…1897",
    vfNote: "ZIP portable con todo incluido. Descomprímelo en Escritorio o Documentos y abre VIDEOFACTORY.exe. SmartScreen puede avisar: «Más información» → «Ejecutar de todas formas».",
    soonTag: "En preparación", soonTitle: "Más herramientas pequeñas",
    soonDesc: "La idea es publicar utilidades concretas, rápidas y locales, una a una, solo cuando estén listas para probarse sin romper nada.",
    howEyebrow: "Sin líos", howTitle: "Descargar, descomprimir, usar",
    step1Title: "Descarga el ZIP", step1Text: "Desde la ficha de cada aplicación, sin crear cuenta.",
    step2Title: "Descomprímelo junto a ti", step2Text: "En Escritorio o Documentos. La app guarda sus archivos en su propia carpeta.",
    step3Title: "Trabaja en local", step3Text: "Tus imágenes y textos no se suben a esta web. Algunas funciones usan voz en línea cuando las activas.",
    supportEyebrow: "Sin anuncios, de momento", supportTitle: "Si te resulta útil",
    supportIntro: "La descarga seguirá siendo gratuita. Si en el futuro añades un botón de apoyo, que sea voluntario y sin funciones bloqueadas.",
    supportCoffee: "Un café simbólico para seguir puliendo las apps.",
    supportPriceTitle: "Precio simbólico",
    supportPrice: "Si una herramienta te ahorra horas, un precio pequeño puede tener sentido en el futuro.",
    supportSoon: "Próximamente", supportSoon2: "Próximamente",
    footerText: "Apps locales: pequeñas, directas y sin humo.",
    footerProfile: "Perfil profesional",
    navPrivacy2: "Privacidad", footerCode: "Descarga actual",
    faqEyebrow: "Antes de descargar", faqTitle: "Preguntas frecuentes",
    faqQ1: "¿Necesito instalar algo más?",
    faqA1: "No. El ZIP portable incluye el programa y FFmpeg. Solo necesitas Windows 10/11 de 64 bits y espacio libre junto a la carpeta descomprimida.",
    faqQ2: "¿Se suben mis textos o imágenes a algún servidor?",
    faqA2: "No por esta web ni para renderizar: la aplicación trabaja en tu ordenador. Solo usa internet cuando generas la voz en línea o, si lo activas, al subir a YouTube.",
    faqQ3: "¿Por qué Windows muestra SmartScreen?",
    faqA3: "El ejecutable no está firmado comercialmente. Si confías en la descarga, pulsa «Más información» y después «Ejecutar de todas formas». El SHA256 del ZIP está junto al botón de descarga.",
    faqQ4: "¿Dónde se guardan los vídeos?",
    faqA4: "En la carpeta `output` que la app crea junto a VIDEOFACTORY.exe, cada vídeo en su propia subcarpeta con subtítulos y metadatos.",
  },
  en: {
    skip: "Skip to content", navApps: "Applications", navHow: "How it works",
    navFaq: "FAQ",
    navPrivacy: "Privacy", navSupport: "Support",
    heroEyebrow: "Small tools for Windows",
    heroTitle: "Apps that run on your computer, not on someone else's cloud.",
    heroLead: "Download, unzip and use them. No account, no uploading your files to a server, no watermarks.",
    heroDownload: "Download VIDEOFACTORY", heroHow: "View the application",
    heroMeta: "v1.4 beta 1 · 64-bit Windows 10/11 · 224 MB portable ZIP · No installation",
    chipLocal: "Local and private", chipNoAccount: "No account",
    chipNoWatermark: "No watermark", chipSpanish: "In Spanish",
    heroCaption: "VIDEOFACTORY: text and images turned into video on your own PC.",
    appsEyebrow: "Downloads", appsTitle: "Available applications",
    appsIntro: "Each download is independent: no sign-up and nothing else to install.",
    vfTag: "Video · Voice · Subtitles",
    vfDesc: "Write a text, add images or GIFs and get a 16:9 or 9:16 video with a Spanish voice, burned subtitles, optional music and YouTube-ready metadata.",
    vfFeature1: "Lightweight scene editor: image, motion and duration before rendering.",
    vfFeature2: "Quick templates and an image-motion control.",
    vfFeature3: "Cancel with real progress and automatic draft saving.",
    vfFeature4: "Runs locally; it only uses the internet to generate voices.",
    vfDownload: "Download the Windows beta", vfCode: "View release notes",
    downloadMeta: "Version 1.4 beta 1 · 64-bit Windows 10/11 · 233 MB ZIP · SHA256 CF9C…1897",
    vfNote: "Portable ZIP with everything included. Unzip it to Desktop or Documents and open VIDEOFACTORY.exe. SmartScreen may warn: \"More info\" → \"Run anyway\".",
    soonTag: "In preparation", soonTitle: "More small tools",
    soonDesc: "The plan is to publish concrete, fast, local utilities one by one, only when they are ready to test without breaking anything.",
    howEyebrow: "No fuss", howTitle: "Download, unzip, use",
    step1Title: "Download the ZIP", step1Text: "From each app's card, without creating an account.",
    step2Title: "Unzip it next to you", step2Text: "On Desktop or Documents. The app keeps its files in its own folder.",
    step3Title: "Work locally", step3Text: "Your images and texts are not uploaded to this website. Some features use an online voice when you enable them.",
    supportEyebrow: "No ads for now", supportTitle: "If it helps you",
    supportIntro: "Downloads will stay free. Any future support button should be voluntary and never lock features away.",
    supportCoffee: "A symbolic coffee to keep polishing the apps.",
    supportPriceTitle: "Symbolic price",
    supportPrice: "If a tool saves you hours, a small price may make sense in the future.",
    supportSoon: "Coming soon", supportSoon2: "Coming soon",
    footerText: "Local apps: small, direct and no nonsense.",
    footerProfile: "Professional profile",
    navPrivacy2: "Privacy", footerCode: "Current download",
    faqEyebrow: "Before you download", faqTitle: "Frequently asked questions",
    faqQ1: "Do I need to install anything else?",
    faqA1: "No. The portable ZIP includes the app and FFmpeg. You only need 64-bit Windows 10/11 and free space next to the unzipped folder.",
    faqQ2: "Are my texts or images uploaded anywhere?",
    faqA2: "Not by this website or for rendering: the app works on your computer. It only uses the internet when you generate the voice online or, if you enable it, when uploading to YouTube.",
    faqQ3: "Why does Windows show SmartScreen?",
    faqA3: "The executable is not commercially signed. If you trust the download, click \"More info\" and then \"Run anyway\". The ZIP SHA256 is next to the download button.",
    faqQ4: "Where are the videos saved?",
    faqA4: "In the `output` folder the app creates next to VIDEOFACTORY.exe, each video in its own subfolder with subtitles and metadata.",
  },
};

function aplicarIdioma(lang) {
  const diccionario = TEXTOS[lang] || TEXTOS.es;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const clave = el.getAttribute("data-i18n");
    if (diccionario[clave]) el.textContent = diccionario[clave];
  });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
  });
  try { localStorage.setItem("apps-idioma", lang); } catch (e) { /* sin almacenamiento: no pasa nada */ }
}

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => aplicarIdioma(btn.getAttribute("data-lang")));
});

// Arranca en el último idioma elegido (o en español por defecto).
(function iniciar() {
  let guardado = "es";
  try { guardado = localStorage.getItem("apps-idioma") || "es"; } catch (e) { /* se mantiene ES */ }
  aplicarIdioma(guardado === "en" ? "en" : "es");
})();
