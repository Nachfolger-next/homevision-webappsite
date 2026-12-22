import { NextResponse, type NextRequest } from 'next/server';
import { i18n, type Locale } from '../i18n-config';
import { publishedSlug } from './booking-copy';

// Only URLs verified as "Property Not Found" and missing from the catalog on 2026-12-18.
// Leave unrecognized IDs to the normal Hostaway resolver. Remove an ID if reactivated.
const retired = new Set([435161, 257825, 349175, 328211, 226995, 454982, 359720, 378435, 359722, 359724]);
const messages: Record<Locale, [string, string]> = { de: ["Diese Unterkunft ist nicht mehr verf\u00FCgbar.", "Verf\u00FCgbare Unterk\u00FCnfte ansehen"],
    el: ['Το κατάλυμα δεν είναι πλέον διαθέσιμο.', 'Δείτε τα διαθέσιμα καταλύματα'],
    en: ['This property is no longer available.', 'Browse available stays'],
    ru: ['Этот объект больше недоступен.', 'Посмотреть варианты размещения'],
    tr: ['Bu konaklama artık mevcut değil.', 'Diğer konaklama seçenekleri'],
    bg: ['Този имот вече не е наличен.', 'Вижте другите места за настаняване'],
    he: ['מקום האירוח אינו זמין עוד.', 'לצפייה במקומות אירוח זמינים'],
};

export function legacyBookingResponse(request: NextRequest, defaultLocale: () => string) {
    const match = request.nextUrl.pathname.match(/^\/(?:(\w{2})\/)?(listings|properties)\/([^/]+)\/?$/);
    if (!match) return;
    const [, prefix, route, slug] = match;
    const idMatch = slug.match(/(?:^|-)([1-9]\d*)$/);
    if (!idMatch) return;
    const id = Number(idMatch[1]);
    const requested = prefix || defaultLocale();
    const lang = i18n.locales.find(l => l === requested);
    if (!lang) return;
    const published = publishedSlug(id);

    if (!published && retired.has(id) && slug !== `stay-${id}`) {
        const [title, link] = messages[lang];
        return new NextResponse(`<!doctype html><html lang="${lang}" dir="${lang === 'he' ? 'rtl' : 'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Homevision</title></head>
<body style="max-width:40rem;margin:12vh auto;padding:1.5rem;font:1rem/1.5 system-ui;color:#183d3c">
<main>Homevision · 404<h1>${title}</h1><a href="/${lang}/properties">${link}</a></main></body></html>`, {
            status: 404,
            headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
        });
    }

    if (!published || (route === 'properties' && slug === published)) return;
    const target = request.nextUrl.clone();
    target.pathname = `/${lang}/properties/${published}`;
    const params = target.searchParams;
    for (const [source, dest] of [['start', 'checkIn'], ['end', 'checkOut'], ['numberOfGuests', 'guests']]) {
        const value = params.get(source);
        if (value && !params.has(dest)) params.set(dest, value);
        params.delete(source);
    }
    // Never use a historic quote as a current price. The booking card requests a fresh quote.
    params.delete('total');
    params.delete('taxes');
    const response = NextResponse.redirect(target, prefix ? 308 : 307);
    if (!prefix) response.headers.set('Vary', 'Accept-Language');
    return response;
}

