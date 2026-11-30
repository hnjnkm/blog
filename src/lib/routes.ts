import { articleKey, articlePath, getArticles } from './articles';
import { localePath, locales } from './locales';
import { sections, type Section } from './sections';

export async function archiveRoutes() {
  const articles = await getArticles();
  const headings = Object.keys(sections) as Section[];
  const listing = locales.flatMap((locale) => [null, ...headings].map((section) => {
    const path = section ? `/${section}/` : '/';
    return {
      path: localePath(locale, path),
      props: { kind: 'listing' as const, locale, section, paths: Object.fromEntries(locales.map((key) => [key, localePath(key, path)])) },
    };
  }));

  const translations = new Map<string, Record<string, string>>();
  for (const article of articles) {
    const key = articleKey(article);
    const paths = translations.get(key) ?? {};
    if (paths[article.data.locale]) throw new Error(`Duplicate translation: ${key} (${article.data.locale})`);
    paths[article.data.locale] = articlePath(article);
    translations.set(key, paths);
  }

  return [...listing, ...articles.map((article) => ({
    path: articlePath(article),
    props: { kind: 'article' as const, article, paths: translations.get(articleKey(article))! },
  }))];
}
