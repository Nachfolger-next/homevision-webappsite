'use client';

import { Suspense, useEffect, useRef, useSyncExternalStore } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';

// Fixed in source so a Vercel NEXT_PUBLIC_GA_MEASUREMENT_ID cannot keep the
// previous ID (the live bundle currently inlines G-22GEJJDZT8 from that env).
const GA_MEASUREMENT_ID = 'G-CRDPXKV9X8';

type Gtag = (...args: unknown[]) => void;

function consentSnapshot(): boolean {
    return localStorage.getItem('cookie-consent') === 'accepted';
}

function subscribeToConsent(onChange: () => void): () => void {
    window.addEventListener('cookie-consent-change', onChange);
    return () => window.removeEventListener('cookie-consent-change', onChange);
}

let gaConfigured = false;

function ensureGtag(): Gtag {
    const w = window as Window & { dataLayer?: IArguments[]; gtag?: Gtag };
    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag !== 'function') {
        w.gtag = function gtag() {
            // gtag.js only drains the Arguments object from the official snippet.
            // A rest array is ignored, so page_view never reaches /g/collect.
            // eslint-disable-next-line prefer-rest-params
            w.dataLayer!.push(arguments);
        } as Gtag;
    }
    if (!gaConfigured) {
        gaConfigured = true;
        w.gtag('js', new Date());
        // The automatic hit would duplicate the manual page_view below.
        w.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
    }
    return w.gtag;
}

function pagePath(pathname: string, searchParams: { toString(): string }): string {
    const query = searchParams.toString();
    return query ? `${pathname}?${query}` : pathname;
}

function RouteChangeTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const lastPath = useRef<string | null>(null);

    useEffect(() => {
        const gtag = ensureGtag();
        const path = pagePath(pathname, searchParams);
        if (lastPath.current === path) return;
        lastPath.current = path;

        gtag('event', 'page_view', {
            page_path: path,
            page_location: window.location.href,
            page_title: document.title,
        });
    }, [pathname, searchParams]);

    return null;
}

export default function GoogleAnalytics() {
    const consentGiven = useSyncExternalStore(subscribeToConsent, consentSnapshot, () => false);

    // No gtag script until the visitor accepts cookies. Reject leaves this false.
    if (!consentGiven) return null;

    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Suspense fallback={null}>
                <RouteChangeTracker />
            </Suspense>
        </>
    );
}

// Helper to track custom events
export function trackEvent(action: string, category: string, label?: string, value?: number) {
    if (typeof window === 'undefined') return;
    // Analytics must not interfere with the success of a business action.
    // Re-check the saved consent for every event, not only on page load.
    try {
        if (!consentSnapshot()) return;
        const gtag = (window as Window & { gtag?: Gtag }).gtag;
        if (!gtag) return;
        gtag('event', action, {
            event_category: category,
            event_label: label,
            ...(value !== undefined ? { value } : {}),
        });
    } catch {
        // A blocked analytics script/storage must never break the form.
    }
}
