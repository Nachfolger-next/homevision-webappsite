import { i18n } from '@/i18n-config';

function isLocale(lang: string): boolean {
    return (i18n.locales as readonly string[]).includes(lang);
}

/**
 * Canonical URL is the page's own locale. hreflang lists every locale,
 * and x-default points at the default locale (Greek).
 */
export function getAlternates(path: string, lang: string = i18n.defaultLocale) {
    const locale = isLocale(lang) ? lang : i18n.defaultLocale;
    const languages: Record<string, string> = {};

    for (const loc of i18n.locales) {
        languages[loc] = `/${loc}${path}`;
    }
    languages['x-default'] = `/${i18n.defaultLocale}${path}`;

    return {
        canonical: `/${locale}${path}`,
        languages,
    };
}

/**
 * Journal articles are only real translations where a locale file exists.
 * Other locales fall back to English content, so they canonicalize to that
 * fallback and are omitted from hreflang (a Russian URL serving English
 * copy is not an ru alternate).
 */
export function getAvailableLocaleAlternates(
    path: string,
    lang: string,
    availableLocales: readonly string[],
) {
    const locales = availableLocales.filter(isLocale);
    const defaultAvailable = locales.includes(i18n.defaultLocale)
        ? i18n.defaultLocale
        : locales.includes('en')
            ? 'en'
            : locales[0] ?? i18n.defaultLocale;
    const contentFallback = locales.includes('en') ? 'en' : defaultAvailable;
    const canonicalLocale = locales.includes(lang) ? lang : contentFallback;

    const languages: Record<string, string> = {};
    for (const loc of locales) {
        languages[loc] = `/${loc}${path}`;
    }
    languages['x-default'] = `/${defaultAvailable}${path}`;

    return {
        canonical: `/${canonicalLocale}${path}`,
        languages,
    };
}
