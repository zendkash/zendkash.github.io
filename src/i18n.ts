export type Locale = 'en' | 'jp';

export const LOCALES: readonly Locale[] = ['en', 'jp'] as const;

export function htmlLang(locale: Locale): string {
  return locale === 'jp' ? 'ja' : 'en';
}

export const SITE_META = {
  title: {
    en: 'Zendai Kashino',
    jp: '柏野　善大',
  },
  description: {
    en: 'OR/ML Engineer',
    jp: '最適化・機械学習 エンジニア',
  },
  langChange: {
    en: 'English',
    jp: '日本語',
  },
} as const;

export interface NavItem {
  slug: string;
  menuOrder: number;
  label: Record<Locale, string>;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { slug: 'index', menuOrder: 1, label: { en: 'Home', jp: 'ホーム' } },
  { slug: 'education', menuOrder: 2, label: { en: 'Education', jp: '学歴' } },
  { slug: 'experience', menuOrder: 3, label: { en: 'Experience', jp: '職歴' } },
  { slug: 'publications', menuOrder: 4, label: { en: 'Publications', jp: '業績' } },
  {
    slug: 'autonomous-wisar',
    menuOrder: 5,
    label: { en: 'Autonomous WiSAR', jp: '自律捜索' },
  },
  { slug: 'other', menuOrder: 100, label: { en: 'Other', jp: '他' } },
  { slug: 'contact', menuOrder: 101, label: { en: 'Contact', jp: '連絡先' } },
] as const;

export const UI_LABELS = {
  experienceTitle: {
    en: 'Experience',
    jp: '職歴',
  },
  educationTitle: {
    en: 'Education',
    jp: '学歴',
  },
  publicationsTitle: {
    en: 'Publications',
    jp: '業績',
  },
  associatedProject: {
    en: 'Associated project',
    jp: '関連プロジェクト',
  },
  associatedCourses: {
    en: 'Associated Courses',
    jp: '関連講義',
  },
  awards: {
    en: 'Awards',
    jp: '受賞',
  },
  publicationTypes: {
    journal: { en: 'Journal Articles', jp: '論文誌' },
    conference: { en: 'Conference Papers', jp: '国際・国内会議' },
    thesis: { en: 'Thesis', jp: '学位論文' },
    workshop: { en: 'Workshop Papers', jp: 'ワークショップ' },
    book: { en: 'Books & Chapters', jp: '書籍・章' },
    preprint: { en: 'Preprints', jp: 'プレプリント' },
    other: { en: 'Other', jp: 'その他' },
  },
} as const;

export function localizePath(slug: string, locale: Locale): string {
  const prefix = locale === 'jp' ? '/jp' : '';
  if (!slug || slug === 'index') {
    return prefix ? `${prefix}/` : '/';
  }
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return `${prefix}/${clean}/`;
}

export function alternateLocalePath(pathname: string, targetLocale: Locale): string {
  // Normalize /jp prefix and trailing slashes
  const stripped = pathname.replace(/^\/jp(?=\/|$)/, '') || '/';
  // Playground is English-only for now, and 404 has no /jp/404/ route
  if (stripped.startsWith('/404')) {
    return targetLocale === 'jp' ? '/jp/' : '/';
  }
  if (targetLocale === 'jp' && stripped.startsWith('/playground')) {
    return '/jp/';
  }
  const ensured = stripped.startsWith('/') ? stripped : `/${stripped}`;
  const withSlash = ensured.endsWith('/') ? ensured : `${ensured}/`;
  if (targetLocale === 'jp') {
    return withSlash === '/' ? '/jp/' : `/jp${withSlash}`;
  }
  return withSlash;
}

export interface TextPart {
  text: string;
  href?: string;
}

/**
 * Splits a string containing simple Markdown inline links `[label](url)`
 * into safe text/link tokens without using raw HTML injection.
 */
export function parseInlineLinks(input: string): TextPart[] {
  const parts: TextPart[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: input.slice(lastIndex, match.index) });
    }
    parts.push({ text: match[1], href: match[2] });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < input.length) {
    parts.push({ text: input.slice(lastIndex) });
  }
  return parts;
}
