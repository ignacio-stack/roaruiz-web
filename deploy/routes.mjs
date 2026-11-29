// @ts-check
/**
 * Redirecciones, reescrituras y cabeceras del sitio: ÚNICA fuente de verdad para Netlify y Vercel.
 *
 * - Netlify: `deploy/integration.mjs` genera `dist/_redirects` y `dist/_headers` en cada build.
 * - Vercel: `npm run deploy:config` regenera `vercel.json` (commitearlo). `npm run check` avisa si no está al día.
 *
 * Sintaxis de rutas (válida para ambos): `:param` para un segmento y `*` al final para "todo lo que siga".
 * Todas las rutas internas terminan en `/` (trailingSlash: 'always').
 */

/** @typedef {[from: string, to: string]} Rule */

/**
 * Añade la versión en inglés (/en/...) de una regla.
 * @param {string} from
 * @param {string} to
 * @returns {Rule[]}
 */
const withEn = (from, to) => [
  [from, to],
  [`/en${from}`, `/en${to}`],
];

/** Redirecciones 301 (el orden importa: gana la primera que coincide). @type {Rule[]} */
export const redirects = [
  // --- Permalinks antiguos de WordPress (/AAAA/MM/slug/) -> /slug/ ---
  ...withEn('/2016/05/breve-nota-sobre-el-despido-individual/', '/breve-nota-sobre-el-despido-individual/'),
  ...withEn(
    '/2016/05/notificacion-al-inquilino-del-piso-de-la-voluntad-del-propietario-de-no-renovar-el-contrato-de-alquiler-de-vivienda/',
    '/notificacion-al-inquilino-del-piso-de-la-voluntad-del-propietario-de-no-renovar-el-contrato-de-alquiler-de-vivienda/',
  ),
  ...withEn('/2016/06/breve-nota-sobre-la-indemnizacion-por-despido/', '/breve-nota-sobre-la-indemnizacion-por-despido/'),
  ...withEn(
    '/2016/06/requisitos-de-la-carta-de-despido-cuando-las-formas-si-importan/',
    '/requisitos-de-la-carta-de-despido-cuando-las-formas-si-importan/',
  ),
  ...withEn('/2016/06/sector-de-hosteleria-en-baleares-la-jornada-laboral/', '/sector-de-hosteleria-en-baleares-la-jornada-laboral/'),
  ...withEn(
    '/2016/11/alquiler-de-vivienda-alquiler-de-temporada-alquiler-de-habitaciones-alquiler-turistico-menudo-lio/',
    '/alquiler-de-vivienda-alquiler-de-temporada-alquiler-de-habitaciones-alquiler-turistico-menudo-lio/',
  ),
  ...withEn('/2016/11/breve-nota-sobre-la-duracion-del-alquiler-de-vivienda/', '/breve-nota-sobre-la-duracion-del-alquiler-de-vivienda/'),
  ...withEn('/2016/11/reparaciones-de-la-vivienda-quien-paga-que/', '/reparaciones-de-la-vivienda-quien-paga-que/'),
  ...withEn('/2017/01/clausulas-suelo/', '/clausulas-suelo/'),
  ...withEn('/2017/01/fases-de-la-sucesion-mortis-causa/', '/fases-de-la-sucesion-mortis-causa/'),
  ...withEn('/2017/07/gastos-de-la-vivienda/', '/gastos-de-la-vivienda-quien-paga-que/'),
  ...withEn('/2018/02/hipoteca-multidivisa/', '/tienes-una-hipoteca-multidivisa-estas-de-suerte/'),

  // --- Entradas cuyo slug cambió ---
  ...withEn('/gastos-de-la-vivienda/', '/gastos-de-la-vivienda-quien-paga-que/'),
  ...withEn('/hipoteca-multidivisa/', '/tienes-una-hipoteca-multidivisa-estas-de-suerte/'),
  ...withEn(
    '/la-importancia-del-contrato-de-alquiler-cuatro-consejos-para-que-no-te-tomen-el-pelo/',
    '/la-importancia-del-contrato-de-alquiler-cuatro-consejos-para-que-no-te-tomen-el-pelo-2/',
  ),

  // --- Archivos por fecha y páginas sin equivalente ---
  ...['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'].flatMap((y) => withEn(`/${y}/*`, '/blog/noticias/')),
  ...['david-roa-ruiz', 'ignacio-roa-nonide', 'ignacio-roa-ruiz', 'sonia-ruiz-hombrebueno'].flatMap((p) =>
    withEn(`/profesionales/${p}/`, '/profesionales/'),
  ),
  ['/category/ibiza/', '/blog/noticias/'],
  ['/en/category/uncategorized/', '/en/blog/noticias/'],
  ['/en/category/ibiza/', '/en/blog/noticias/'],
  ...withEn('/blog/', '/blog/noticias/'),
  ['/noticias/', '/blog/noticias/'],
];

/** Reescrituras 200 (se sirve otro archivo sin cambiar la URL). Solo actúan si la ruta no existe. @type {Rule[]} */
export const rewrites = [
  // --- Feeds de WordPress: todos al feed general ---
  ['/feed/', '/feed.xml'],
  ['/feed', '/feed.xml'],
  ['/comments/feed/', '/feed.xml'],
  ['/en/feed/', '/feed.xml'],
  ['/en/comments/feed/', '/feed.xml'],
  ...['category', 'tag', 'author'].flatMap((k) => /** @type {Rule[]} */ ([[`/${k}/:slug/feed/`, '/feed.xml'], [`/en/${k}/:slug/feed/`, '/feed.xml']])),
  ['/:slug/feed/', '/feed.xml'],
  ['/en/:slug/feed/', '/feed.xml'],
];

/**
 * Respuestas 404 con una página concreta. Solo Netlify puede hacerlo (Vercel no permite fijar el código de estado en una
 * reescritura): en Vercel, `/404.html` redirige a `/en/404/` las rutas bajo `/en/` con un script (ver `src/components/NotFound.astro`).
 * @type {Rule[]}
 */
export const notFound = [
  ['/wp-json/*', '/404.html'],
  ['/en/wp-json/*', '/404.html'],
  // Tiene que ser la última regla.
  ['/en/*', '/en/404/'],
];

/** Cabeceras HTTP por ruta. @type {{ source: string, values: Record<string, string> }[]} */
export const headers = [
  {
    source: '/*',
    values: {
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'SAMEORIGIN',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    },
  },
  { source: '/_astro/*', values: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
  { source: '/wp-content/uploads/*', values: { 'Cache-Control': 'public, max-age=604800' } },
  { source: '/feed.xml', values: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
];
