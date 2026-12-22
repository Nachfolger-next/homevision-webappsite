import Link from 'next/link';
import { collectionPaths, collectionStays, parkingStay, stayCollectionCopy, type CollectionKind } from '@/lib/stay-collections';
import { collection, collectionPath, twoBedrooms } from '@/lib/two-bedroom';
import { listingCopy } from '@/lib/booking-copy';
import { coverUrl } from '@/lib/stay-cover';
import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import PropertiesClient from '@/components/booking/PropertiesClient';
import type { Locale } from '@/i18n-config';
import { getListingsWithPricing } from '@/lib/hostaway';
import { getDictionary } from '@/lib/get-dictionary';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return pageMetadata('properties', lang);
}

export default async function PropertiesPage({
    params,
}: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    // Static generation has no Hostaway credentials in some environments.
    // When they are set (production), listings are still fetched at build time.
    const listings = process.env.HOSTAWAY_ACCOUNT_ID && process.env.HOSTAWAY_CLIENT_SECRET
        ? await getListingsWithPricing(lang)
        : [];
    const dict = await getDictionary(lang as Locale);

    // Cards need only the cover and the map popup uses at most five photos.
    // Keep detail text and the remaining gallery out of the serialized catalog.
    const cards = listings.map(p => ({
        ...p,
        name: listingCopy(p, lang as Locale).title,
        description: '',
        amenityIds: [],
        bedTypes: [],
        images: p.images.slice(0, 5).map((photo, i) =>
            i === 0 ? { ...photo, url: coverUrl(photo.url) } : photo),
    }));

    const locale = lang as Locale;
    const copy = stayCollectionCopy[locale];
    const parking = parkingStay(listings, locale);
    const links = [
        ...(listings.some(twoBedrooms) ? [{ path: collectionPath, label: collection[locale].link }] : []),
        ...(Object.keys(collectionPaths) as CollectionKind[])
            .filter(kind => collectionStays(listings, kind, locale).length >= 2)
            .map(kind => ({ path: collectionPaths[kind], label: copy[kind].title })),
        ...(parking ? [{ path: `/properties/${parking.slug}`, label: copy.parking }] : []),
    ];
    const comparison = links.length ? (
        <div className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(link => <Link key={link.path} href={`/${lang}${link.path}`} prefetch={false}
                className="text-sm underline underline-offset-4 text-[var(--color-accent-dark)]">
                {link.label}
            </Link>)}
        </div>
    ) : null;
    return <PropertiesClient lang={lang as Locale} initialListings={cards} dict={dict} comparison={comparison} />;
}
