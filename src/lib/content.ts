import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

type Col = 'servicios' | 'unidades' | 'casos' | 'insights' | 'socios';

/** Entradas de una colección en un idioma, con slug limpio y orden. */
export async function byLang(col: Col, lang: Lang) {
  const all = await getCollection(col, (e: any) => e.id.startsWith(`${lang}/`) && e.data.publicado !== false);
  const items = all.map((e: any) => ({ ...e, slug: e.id.replace(`${lang}/`, '') }));
  return items.sort((a: any, b: any) => {
    if ('orden' in a.data) return a.data.orden - b.data.orden;
    if ('fecha' in a.data) return +b.data.fecha - +a.data.fecha;
    return 0;
  });
}

export async function pageData(lang: Lang, name: string) {
  const mods = import.meta.glob('../data/paginas/*/*.json', { eager: true, import: 'default' });
  return mods[`../data/paginas/${lang}/${name}.json`] as Record<string, any>;
}
