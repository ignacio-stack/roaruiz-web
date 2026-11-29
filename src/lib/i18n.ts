export const langs = ['es', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    htmlLang: 'es-ES',
    locale: 'es_ES',
    siteName: 'Roa Ruiz Abogados Ibiza',
    home: 'Inicio',
    firm: 'La Firma',
    professionals: 'Profesionales',
    areas: 'Áreas de práctica',
    blog: 'Blog',
    contact: 'Contacto',
    callUs: 'LLÁMANOS:',
    search: 'Buscar...',
    searchLabel: 'Buscar',
    noResults: 'No se han encontrado resultados.',
    latestNews: 'Últimas noticias',
    postedIn: 'Escrito en:',
    tags: 'Tags:',
    category: 'Categoría',
    tag: 'Etiqueta',
    loadMore: 'Cargar más',
    next: 'Siguiente',
    prev: 'Anterior',
    legal: 'Aviso Legal',
    editedBy: 'Editado por',
    skip: 'Ir al contenido',
    openMenu: 'Abrir/Cerrar menú',
    share: 'Compartir',
    tweet: 'Tuitear',
    pinIt: 'Pin it',
    allPosts: 'Todas las entradas',
    notFoundTitle: 'Página no encontrada',
    notFoundText: 'La página que buscas no existe o ha cambiado de dirección.',
    backHome: 'Volver al inicio',
    author: 'Entradas de Roaruiz',
    switchTo: 'English',
    homeTitle: 'Roa Ruiz Abogados. Más de 30 años de experiencia en Ibiza',
    homeDescription:
      'Firma de abogados fundada en 1983 en la isla de Ibiza. Más de 30 años de experiencia nos avalan. Contacte con nosotros sin compromiso. 971300162',
    firmTitle: 'Roa Ruiz Abogados. La Firma. Más de 30 años de experiencia en Ibiza',
    prosTitle: 'Roa Ruiz Abogados. Profesionales. En Ibiza desde hace más de 30 años',
    areasTitle: 'Roa Ruiz Abogados. Áreas. Más de 30 años de experiencia en Ibiza',
    contactTitle: 'Roa Ruiz Abogados. Contacto. Más de 30 años de experiencia en Ibiza',
    mapTitle: 'Ubicación de Roa Ruiz Abogados en Ibiza',
    address: 'Calle Aragón 67, 4º, 2ª y 3ª',
  },
  en: {
    htmlLang: 'en-GB',
    locale: 'en_GB',
    siteName: 'Roa Ruiz Abogados Ibiza',
    home: 'Home',
    firm: 'The Law Firm',
    professionals: 'Professionals',
    areas: 'Practice Areas',
    blog: 'Blog',
    contact: 'Contact',
    callUs: 'CALL US HERE:',
    search: 'Search...',
    searchLabel: 'Search',
    noResults: 'No results found.',
    latestNews: 'Latest News',
    postedIn: 'Posted in:',
    tags: 'Tags:',
    category: 'Category',
    tag: 'Tag',
    loadMore: 'Load more',
    next: 'Next',
    prev: 'Previous',
    legal: 'Aviso Legal',
    editedBy: 'Editado por',
    skip: 'Skip to content',
    openMenu: 'Open/Close Menu',
    share: 'Share',
    tweet: 'Tweet',
    pinIt: 'Pin it',
    allPosts: 'All posts',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    backHome: 'Back to home',
    author: 'Posts by Roaruiz',
    switchTo: 'Español',
    homeTitle: 'Roa Ruiz Abogados. More than 30 years of experience in Ibiza',
    homeDescription:
      'Law firm founded in 1983 on the island of Ibiza. More than 30 years of experience. Contact us without obligation. 971300162',
    firmTitle: 'Roa Ruiz Abogados. The Law Firm. More than 30 years of experience in Ibiza',
    prosTitle: 'Roa Ruiz Abogados. Professionals. In Ibiza for more than 30 years',
    areasTitle: 'Roa Ruiz Abogados. Practice Areas. More than 30 years of experience in Ibiza',
    contactTitle: 'Roa Ruiz Abogados. Contact. More than 30 years of experience in Ibiza',
    mapTitle: 'Location of Roa Ruiz Abogados in Ibiza',
    address: 'Aragón ST 67, 4º, 2ª y 3ª',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

/** Ruta localizada con barra final: localePath('en', '/la-firma/') -> '/en/la-firma/' */
export function localePath(lang: Lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  const clean = p.endsWith('/') ? p : `${p}/`;
  return lang === defaultLang ? clean : `/en${clean}`;
}

/** Quita el prefijo de idioma de una ruta. */
export function stripLang(pathname: string): { lang: Lang; path: string } {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return { lang: 'en', path: pathname.slice(3) || '/' };
  }
  return { lang: 'es', path: pathname };
}

export function formatDate(date: Date, lang: Lang) {
  const parts = new Intl.DateTimeFormat(ui[lang].htmlLang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Madrid',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('day')} ${get('month')}, ${get('year')}`;
}

/**
 * Rutas de `getStaticPaths` para páginas que existen en ambos idiomas.
 * Debe devolver un array nuevo cada vez: Astro le añade propiedades internas.
 */
export const langPaths = () =>
  langs.map((l) => ({ params: { lang: l === defaultLang ? undefined : l }, props: { lang: l } }));
