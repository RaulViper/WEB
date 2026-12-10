export type Lang = 'es' | 'en';

/** Rutas de cada página por idioma. La clave es el identificador interno. */
export const routes = {
  home: { es: '/', en: '/en/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  services: { es: '/servicios/', en: '/en/services/' },
  airline: { es: '/industria-aerea/', en: '/en/airline-industry/' },
  group: { es: '/grupo/', en: '/en/group/' },
  cases: { es: '/casos/', en: '/en/case-studies/' },
  insights: { es: '/insights/', en: '/en/insights/' },
  academy: { es: '/academy/', en: '/en/academy/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  thanks: { es: '/contacto/gracias/', en: '/en/contact/thanks/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  cookies: { es: '/cookies/', en: '/en/cookies/' },
  terms: { es: '/terminos/', en: '/en/terms/' },
} as const;

export type RouteKey = keyof typeof routes;

export const r = (key: RouteKey, lang: Lang) => routes[key][lang];

/** Ruta de detalle de una colección (servicio, caso, artículo) */
export const detail = (key: 'services' | 'cases' | 'insights', slug: string, lang: Lang) =>
  `${routes[key][lang]}${slug}/`;

export const ui = {
  es: {
    nav: { services: 'Servicios', airline: 'Industria aérea', group: 'Grupo', cases: 'Casos', insights: 'Insights', about: 'Nosotros', academy: 'Academy' },
    cta: 'Hablemos',
    skip: 'Saltar al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    langName: 'Español',
    otherLang: 'English',
    seeAll: 'Ver todos',
    readMore: 'Ver más',
    back: 'Volver',
    footer: {
      tagline: 'Consultoría en tecnología, procesos y transformación. Con base en Lima, trabajamos donde nos necesiten.',
      company: 'Empresa',
      legal: 'Legal',
      contact: 'Contacto',
      rights: 'Todos los derechos reservados.',
    },
    legal: { privacy: 'Privacidad', cookies: 'Cookies', terms: 'Términos de uso' },
    date: 'es-PE',
  },
  en: {
    nav: { services: 'Services', airline: 'Airline industry', group: 'Group', cases: 'Case studies', insights: 'Insights', about: 'About', academy: 'Academy' },
    cta: "Let's talk",
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    langName: 'English',
    otherLang: 'Español',
    seeAll: 'See all',
    readMore: 'Read more',
    back: 'Back',
    footer: {
      tagline: 'Technology, process and transformation consulting. Based in Lima, working wherever you need us.',
      company: 'Company',
      legal: 'Legal',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
    legal: { privacy: 'Privacy', cookies: 'Cookies', terms: 'Terms of use' },
    date: 'en-US',
  },
} as const;
