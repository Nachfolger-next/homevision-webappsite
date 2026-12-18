export const i18n = {
    defaultLocale: 'el',
    locales: ['el', 'en', 'ru', 'tr', 'bg', 'he', 'de'],
} as const;

export type Locale = (typeof i18n)['locales'][number];

