import { articleKey, articlePath, getArticles, matchesSection } from './articles';
import { localePath, locales, type Locale } from './locales';
import { sections, type Section } from './sections';
import { topicPath, type Topic } from './topics';

const pageSize = 18;
type Articles = Awaited<ReturnType<typeof getArticles>>;

export function archivePagePath(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}page/${page}/`;
}

function paginatedRoutes(
  articles: Articles,
  pathForLocale: (locale: Locale) => string,
  includeEmpty = false,
) {
  const lists = locales.flatMap((locale) => {
    const entries = articles.filter(({ data }) => data.locale === locale);
    if (!entries.length && !includeEmpty) return [];
    return [{ locale, entries, basePath: pathForLocale(locale), pageCount: Math.max(1, Math.ceil(entries.length / pageSize)) }];
  });

  return lists.flatMap(({ locale, entries, basePath, pageCount }) => Array.from({ length: pageCount }, (_, index) => {
    const page = index + 1;
    const path = archivePagePath(basePath, page);
    const paths = Object.fromEntries(lists.filter((list) => list.pageCount >= page)
      .map((list) => [list.locale, archivePagePath(list.basePath, page)]));
    return { path, props: { locale, paths, page, pageCount, basePath, articles: entries.slice(index * pageSize, page * pageSize) } };
  }));
}

export async function archiveRoutes() {
  const articles = await getArticles();
  const headings = Object.keys(sections) as Section[];
  const listing = [null, ...headings].flatMap((section) => {
    const path = section ? `/${section}/` : '/';
    const entries = section ? articles.filter(({ data }) => matchesSection(data, section)) : [
      ...articles.filter(({ data }) => data.topic !== 'cinema-parking'),
      ...articles.filter(({ data }) => data.topic === 'cinema-parking'),
    ];
    return paginatedRoutes(entries, (locale) => localePath(locale, path), section === null).map((route) => ({
      ...route,
      props: { ...route.props, kind: 'listing' as const, section },
    }));
  });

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
    return paginatedRoutes(entries, (locale) => topicPath(topic, locale)).map((route) => ({
      ...route,
      props: { ...route.props, kind: 'topic' as const, topic },
    }));
  });

  return [...listing, ...topicListings, ...articles.map((article) => ({
    path: articlePath(article),
    props: { kind: 'article' as const, article, paths: translations.get(articleKey(article))! },
  }))];
}
