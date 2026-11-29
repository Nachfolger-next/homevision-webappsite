import { i18n } from '../i18n-config';

/**
 * Old URLs Google still ranks. Unprefixed paths go to the default locale.
 * Locale-prefixed paths keep that locale.
 */
const LEGACY_PATHS: { source: string; destination: string }[] = [
    { source: 'quote', destination: 'contact' },
    { source: 'resource-center', destination: 'services' },
];

export function legacyRedirectPath(pathname: string): string | null {
    const trimmed = pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname;
    const parts = trimmed.split('/').filter(Boolean);

    if (parts.length === 1) {
        const match = LEGACY_PATHS.find((entry) => entry.source === parts[0]);
        if (match) return `/${i18n.defaultLocale}/${match.destination}`;
    }

    if (parts.length === 2 && (i18n.locales as readonly string[]).includes(parts[0])) {
        const match = LEGACY_PATHS.find((entry) => entry.source === parts[1]);
        if (match) return `/${parts[0]}/${match.destination}`;
    }

    return null;
}

/** next.config redirects. statusCode 301 (permanent: true is 308 in Next.js). */
export function buildLegacyRedirects(): {
    source: string;
    destination: string;
    statusCode: 301;
}[] {
    const localeGroup = i18n.locales.join('|');

    return LEGACY_PATHS.flatMap(({ source, destination }) => [
        {
            source: `/${source}`,
            destination: `/${i18n.defaultLocale}/${destination}`,
            statusCode: 301 as const,
        },
        {
            source: `/${source}/`,
            destination: `/${i18n.defaultLocale}/${destination}`,
            statusCode: 301 as const,
        },
        {
            source: `/:lang(${localeGroup})/${source}`,
            destination: `/:lang/${destination}`,
            statusCode: 301 as const,
        },
        {
            source: `/:lang(${localeGroup})/${source}/`,
            destination: `/:lang/${destination}`,
            statusCode: 301 as const,
        },
    ]);
}
