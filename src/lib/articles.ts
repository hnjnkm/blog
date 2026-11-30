import { getCollection } from 'astro:content';
import type { Section } from './sections';
import { language, localePath, type Locale } from './locales';
import type { CollectionEntry } from 'astro:content';

export async function getArticles(section: Section = 'latest', locale?: Locale) {
  const articles = await getCollection('articles', ({ data }) => {
    if (data.draft || (locale && data.locale !== locale)) return false;
    switch (section) {
      case 'latest': return true;
      case 'guides': return data.type === 'guide' || data.type === 'how-to';
      case 'deals': return data.type === 'deal';
      default: return data.category === section;
    }
  });
  return articles.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export function articleDate(date: Date, locale: Locale) {
  return {
    datetime: date.toISOString(),
    label: new Intl.DateTimeFormat(language[locale].tag, {
      dateStyle: 'long',
      timeZone: 'Asia/Seoul',
    }).format(date),
  };
}

export function articleKey({ id, data }: CollectionEntry<'articles'>) {
  return data.translationKey ?? id;
}

export function articlePath(article: CollectionEntry<'articles'>) {
  return localePath(article.data.locale, `/articles/${articleKey(article)}/`);
}

export function articleAuthor(name: string, locale: Locale) {
  return name === 'Jude' && locale === 'ko' ? '주드' : name;
}
