import { SITE_URL } from '@/lib/seo';
import { MetadataRoute } from 'next';
import { i18n } from '../i18n-config';
import { getArticleLocales, getArticleSlugs } from '@/lib/journal';
import { getAlternates, getAvailableLocaleAlternates } from '@/lib/metadata';

const baseUrl = SITE_URL;

function absoluteLanguages(languages: Record<string, string>): Record<string, string> {
    const absolute: Record<string, string> = {};
    for (const [locale, path] of Object.entries(languages)) {
        absolute[locale] = `${baseUrl}${path}`;
    }
    return absolute;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

    // Core routes that exist across all languages
    const routes = [
        '',
        '/about',
        '/services',
        '/digital',
        '/management',
        '/portfolio',
        '/properties',
        '/contact',
        '/privacy',
        '/terms',
    ];

    const sitemapEntries: MetadataRoute.Sitemap = [];

    // Add all localized routes
    for (const locale of i18n.locales) {
        for (const route of routes) {
            sitemapEntries.push({
                url: `${baseUrl}/${locale}${route}`,
                lastModified: new Date(),
                changeFrequency: route === '' || route === '/portfolio' ? 'weekly' : 'monthly',
                priority: route === '' ? 1 : 0.8,
                alternates: { languages: absoluteLanguages(getAlternates(route, locale).languages) },
            });
        }

        // Add Journal index page
        sitemapEntries.push({
            url: `${baseUrl}/${locale}/journal`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
            alternates: { languages: absoluteLanguages(getAlternates('/journal', locale).languages) },
        });
    }

    // Journal articles ship as el.md and en.md only. Other locales reuse the
    // English file, so they are left out of the sitemap instead of being
    // advertised as translations.
    try {
        const articleSlugs = getArticleSlugs();
        for (const slug of articleSlugs) {
            const locales = getArticleLocales(slug);
            if (locales.length === 0) continue;
            const languages = absoluteLanguages(
                getAvailableLocaleAlternates(`/journal/${slug}`, locales[0], locales).languages
            );
            for (const locale of locales) {
                sitemapEntries.push({
                    url: `${baseUrl}/${locale}/journal/${slug}`,
                    lastModified: new Date(),
                    changeFrequency: 'monthly',
                    priority: 0.6,
                    alternates: { languages },
                });
            }
        }
    } catch {
        // Journal directory might not exist yet
    }

    // Dynamic property pages — fetch listing slugs from Hostaway
    try {
        const { getListings } = await import('@/lib/hostaway');
        const listings = await getListings('en');
        for (const listing of listings) {
            for (const locale of i18n.locales) {
                sitemapEntries.push({
                    url: `${baseUrl}/${locale}/properties/${listing.slug}`,
                    lastModified: new Date(),
                    changeFrequency: 'weekly',
                    priority: 0.7,
                    alternates: {
                        languages: absoluteLanguages(getAlternates(`/properties/${listing.slug}`, locale).languages),
                    },
                });
            }
        }
    } catch {
        // Hostaway API might be unavailable during build
    }

    return sitemapEntries;
}
