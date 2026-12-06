export const locales = ['ko', 'en', 'zh-cn', 'ja', 'es'] as const;
export type Locale = typeof locales[number];
export const language = {
  ko: { tag: 'ko', flag: 'kr', name: '한국어' },
  en: { tag: 'en', flag: 'us', name: 'English' },
  'zh-cn': { tag: 'zh-Hans', flag: 'cn', name: '简体中文' },
  ja: { tag: 'ja', flag: 'jp', name: '日本語' },
  es: { tag: 'es', flag: 'es', name: 'Español' },
};

export const copy = {
  ko: { light: '라이트 모드', dark: '다크 모드', intro: '테크와 리빙을 위한 독립 매거진.', skip: '본문 바로가기', nav: '카테고리', languages: '언어', back: '목록', empty: '아직 이 카테고리에 발행된 글이 없습니다.', all: '전체', sections: ['최신', '테크', '리빙', '가전', '가이드', '특가'], types: ['신제품 소개', '구매 가이드', '사용법', '특가'] },
  en: { light: 'Light mode', dark: 'Dark mode', intro: 'An independent magazine for tech and living.', skip: 'Skip to content', nav: 'Categories', languages: 'Language', back: 'Back to articles', empty: 'No articles in this category yet.', all: 'All', sections: ['Latest', 'Tech', 'Living', 'Appliances', 'Guides', 'Deals'], types: ['New products', 'Buying guide', 'How-to', 'Deal'] },
  'zh-cn': { light: '浅色模式', dark: '深色模式', intro: '关注科技与生活的独立杂志。', skip: '跳转到正文', nav: '分类', languages: '语言', back: '返回列表', empty: '此分类暂未发布文章。', all: '全部', sections: ['最新', '科技', '生活', '家电', '指南', '优惠'], types: ['新品介绍', '选购指南', '操作指南', '优惠'] },
  ja: { light: 'ライトモード', dark: 'ダークモード', intro: 'テックと暮らしの独立系マガジン。', skip: '本文へ移動', nav: 'カテゴリー', languages: '言語', back: '記事一覧', empty: 'このカテゴリーにはまだ記事がありません。', all: 'すべて', sections: ['新着', 'テック', '暮らし', '家電', 'ガイド', 'セール'], types: ['新製品', '購入ガイド', '使い方', 'セール'] },
  es: { light: 'Modo claro', dark: 'Modo oscuro', intro: 'Una revista independiente sobre tecnología y hogar.', skip: 'Saltar al contenido', nav: 'Categorías', languages: 'Idioma', back: 'Volver a los artículos', empty: 'Aún no hay artículos en esta categoría.', all: 'Todo', sections: ['Lo último', 'Tecnología', 'Hogar', 'Electrodomésticos', 'Guías', 'Ofertas'], types: ['Novedades', 'Guía de compra', 'Tutorial', 'Oferta'] },
};

export const archiveNavigation = {
  ko: { label: '목록 페이지', first: '첫 페이지', previous: '이전 페이지', next: '다음 페이지', last: '마지막 페이지', page: (number: number) => `${number}페이지` },
  en: { label: 'Article list pages', first: 'First page', previous: 'Previous page', next: 'Next page', last: 'Last page', page: (number: number) => `Page ${number}` },
  'zh-cn': { label: '文章列表分页', first: '第一页', previous: '上一页', next: '下一页', last: '最后一页', page: (number: number) => `第 ${number} 页` },
  ja: { label: '記事一覧のページ', first: '最初のページ', previous: '前のページ', next: '次のページ', last: '最後のページ', page: (number: number) => `${number}ページ` },
  es: { label: 'Páginas de la lista de artículos', first: 'Primera página', previous: 'Página anterior', next: 'Página siguiente', last: 'Última página', page: (number: number) => `Página ${number}` },
};

export function localePath(locale: Locale, path: string) {
  return locale === 'ko' ? path : `/${locale}${path}`;
}

export function siteName() {
  return "juderoom";
}
