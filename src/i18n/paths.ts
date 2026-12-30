import type { Lang } from './content';

/** Build a path for a page in a language. page: '' | 'about' | 'gallery' */
export function pathFor(lang: Lang, page = ''): string {
  const prefix = lang === 'en' ? '' : '/tr';
  return `${prefix}/${page}${page ? '/' : ''}` || '/';
}

export const other = (lang: Lang): Lang => (lang === 'en' ? 'tr' : 'en');
