export const langs = ['en', 'ko'] as const;
export type Lang = (typeof langs)[number];

export const ui = {
  en: {
    siteTitle: 'Jambo Studio',
    tagline: 'Devlog of a web developer making a 3D game with AI.',
    posts: 'Devlog',
    empty: 'First post coming soon.',
    other: '한국어',
    back: 'All posts',
  },
  ko: {
    siteTitle: 'Jambo Studio',
    tagline: '웹 개발자가 AI로 3D 게임을 만드는 개발 일지',
    posts: '개발 일지',
    empty: '첫 글을 준비하고 있습니다.',
    other: 'English',
    back: '전체 글',
  },
} as const;

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'ko' : 'en');

/** Prefix a site path with the configured base, e.g. url('/en/') -> '/jambostudio/en/'. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
