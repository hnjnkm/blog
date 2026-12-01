import { articleKey, articlePath, getArticles } from './articles';
import { localePath, locales } from './locales';
import { sections, type Section } from './sections';
import { topicPath, type Topic } from './topics';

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

  const topicListings = [...new Set(articles.map(({ data }) => data.topic))].flatMap((topic: Topic) => {
    const entries = articles.filter(({ data }) => data.topic === topic);
    const available = locales.filter((locale) => entries.some(({ data }) => data.locale === locale));
    const paths = Object.fromEntries(available.map((locale) => [locale, topicPath(topic, locale)]));
    return available.map((locale) => ({
      path: paths[locale],
      props: { kind: 'topic' as const, locale, topic, paths, articles: entries.filter(({ data }) => data.locale === locale) },
    }));
  });

  return [...listing, ...topicListings, ...articles.map((article) => ({
    path: articlePath(article),
    props: { kind: 'article' as const, article, paths: translations.get(articleKey(article))! },
  }))];
}
