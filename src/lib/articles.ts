import { getCollection } from 'astro:content';
import type { Section } from './sections';

export async function getArticles(section: Section = 'latest') {
  const articles = await getCollection('articles', ({ data }) => {
    if (data.draft) return false;
    switch (section) {
      case 'latest': return true;
      case 'guides': return data.type === 'guide' || data.type === 'how-to';
      case 'deals': return data.type === 'deal';
      default: return data.category === section;
    }
  });
  return articles.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export function articleDate(date: Date) {
  return date.toISOString().slice(0, 10);
}
