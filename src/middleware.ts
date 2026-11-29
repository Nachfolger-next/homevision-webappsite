import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';
import { legacyRedirectPath } from './lib/legacy-redirects';
import { match as matchLocale } from '@formatjs/intl-localematcher';
import Negotiator from 'negotiator';

const ROOT_METADATA = new Set(['/robots.txt', '/sitemap.xml']);

function getLocale(request: NextRequest): string | undefined {
    // Negotiator expects plain object so we need to transform headers
    const negotiatorHeaders: Record<string, string> = {};
    request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

    // @ts-ignore locales are readonly
    const locales: string[] = i18n.locales;

    // Use negotiator and intl-localematcher to get best locale
    let languages = new Negotiator({ headers: negotiatorHeaders }).languages(
        locales
    );

    const locale = matchLocale(languages, locales, i18n.defaultLocale);

    return locale;
}

export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // Metadata routes must stay at the site root. The matcher also excludes
    // them; this is a second guard if a request still reaches middleware.
    if (ROOT_METADATA.has(pathname)) {
        return NextResponse.next();
    }

    // Permanent redirects for retired URLs. These run before the locale
    // prefix below so /quote is not first sent to /el/quote (which 404s).
    // next.config redirects are the primary 301 (they run before middleware);
    // this covers the same paths if a request reaches middleware first.
    const legacyTarget = legacyRedirectPath(pathname);
    if (legacyTarget) {
        const url = request.nextUrl.clone();
        url.pathname = legacyTarget;
        return NextResponse.redirect(url, 301);
    }

    // 1. Handle booking subdomain routing
    const hostname = request.headers.get('host') || '';
    const isBookingSubdomain = hostname.startsWith('booking.');

    if (isBookingSubdomain) {
        // Redirect root / to /properties
        if (pathname === '/') {
            const locale = getLocale(request);
            return NextResponse.redirect(new URL(`/${locale}/properties`, request.url));
        }

        // Redirect exact locale root (e.g. /en or /el) to /en/properties or /el/properties
        const isExactLocaleRoot = i18n.locales.some(
            (locale) => pathname === `/${locale}` || pathname === `/${locale}/`
        );
        if (isExactLocaleRoot) {
            const locale = pathname.split('/')[1];
            return NextResponse.redirect(new URL(`/${locale}/properties`, request.url));
        }
    }

    // 2. Default locale redirection
    const pathnameIsMissingLocale = i18n.locales.every(
        (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    );

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
        const locale = getLocale(request);

        // e.g. incoming request is /products
        // The new URL is now /en-US/products
        return NextResponse.redirect(
            new URL(
                `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`,
                request.url
            )
        );
    }
}

export const config = {
    // Matcher ignoring `/_next/`, `/api/`, and static files
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|webm|mov|ico)$).*)'],
};
