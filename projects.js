// Lista de proyectos de la web.
// Para añadir una aplicación: duplica un objeto, cambia sus textos e imágenes
// y vuelve a publicar. No hace falta tocar la estructura de la página.
// Nota: esto es una web estática sin base de datos; una clave de administrador
// real aquí sería visible para cualquiera, así que no se incluye ninguna.
window.APP_PROJECTS = [
  {
    id: "videofactory",
    status: "available",
    name: "VIDEOFACTORY",
    tag: {
      es: "Vídeo · Voz · Subtítulos",
      en: "Video · Voice · Subtitles",
    },
    description: {
      es: "Escribe un texto, añade imágenes o GIF y obtén un vídeo 16:9 o 9:16 con voz en español, subtítulos quemados, música opcional y metadatos listos para YouTube.",
      en: "Write a text, add images or GIFs and get a 16:9 or 9:16 video with a Spanish voice, burned subtitles, optional music and YouTube-ready metadata.",
    },
    features: [
      {
        es: "Editor ligero por escenas: imagen, movimiento y duración antes de generar.",
        en: "Lightweight scene editor: image, motion and duration before rendering.",
      },
      {
        es: "Plantillas rápidas y control de movimiento de imágenes.",
        en: "Quick templates and an image-motion control.",
      },
      {
        es: "Cancelación con progreso real y borrador automático.",
        en: "Cancel with real progress and automatic draft saving.",
      },
      {
        es: "Funciona en local; solo usa internet para generar las voces.",
        en: "Runs locally; it only uses the internet to generate voices.",
      },
    ],
    image: "assets/videofactory.png",
    imageAlt: {
      es: "VIDEOFACTORY en tema claro retro",
      en: "VIDEOFACTORY in the light retro theme",
    },
    secondaryImage: "assets/guion_escenas.png",
    secondaryAlt: {
      es: "Editor ligero Guion por escenas",
      en: "Lightweight scene editor",
    },
    downloadUrl: "https://github.com/Jesusrl33/mis-apps-web/releases/tag/v1.4-beta.1",
    notesUrl: "https://github.com/Jesusrl33/mis-apps-web/releases/tag/v1.4-beta.1",
    downloadLabel: {
      es: "Descargar beta para Windows",
      en: "Download the Windows beta",
    },
    notesLabel: {
      es: "Ver notas de la versión",
      en: "View release notes",
    },
    meta: {
      es: "Versión 1.4 beta 1 · Windows 10/11 de 64 bits · ZIP de 233 MB · SHA256 CF9C…1897",
      en: "Version 1.4 beta 1 · 64-bit Windows 10/11 · 233 MB ZIP · SHA256 CF9C…1897",
    },
    note: {
      es: "ZIP portable con todo incluido. Descomprímelo en Escritorio o Documentos y abre VIDEOFACTORY.exe. SmartScreen puede avisar: «Más información» → «Ejecutar de todas formas».",
      en: "Portable ZIP with everything included. Unzip it to Desktop or Documents and open VIDEOFACTORY.exe. SmartScreen may warn: \"More info\" → \"Run anyway\".",
    },
  },
  {
    id: "more-tools",
    status: "soon",
    name: {
      es: "Más herramientas pequeñas",
      en: "More small tools",
    },
    tag: {
      es: "En preparación",
      en: "In preparation",
    },
    description: {
      es: "La idea es publicar utilidades concretas, rápidas y locales, una a una, solo cuando estén listas para probarse sin romper nada.",
      en: "The plan is to publish concrete, fast, local utilities one by one, only when they are ready to test without breaking anything.",
    },
  },
];
