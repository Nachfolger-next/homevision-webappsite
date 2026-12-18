import { coverUrl } from '@/lib/stay-cover';
import { formatHour } from '@/lib/booking-hours';
import { SITE_URL } from '@/lib/seo';
import { listingCopy } from '@/lib/booking-copy';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PropertyDetailClient from '@/components/booking/PropertyDetailClient';
import { getListingBySlug, getListings, getAmenities } from '@/lib/hostaway';
import { getDictionary } from '@/lib/get-dictionary';
import { getAlternates } from '@/lib/metadata';
import type { Locale } from '@/i18n-config';

// Generate static params for all property slugs
export async function generateStaticParams() {
    try {
        const listings = await getListings();
        return listings.map((listing) => ({
            slug: listing.slug,
        }));
    } catch {
        return [];
    }
}

// Dynamic SEO metadata
export async function generateMetadata({
    params,
}: {
    params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
    const { slug, lang } = await params;
    const property = await getListingBySlug(slug, lang);

    if (!property) {
        return {
            title: 'Property Not Found',
        };
    }

    const { title, description } = listingCopy(property, lang as Locale);
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url: `${SITE_URL}/${lang}/properties/${property.slug}`,
            images: property.images[0]?.url ? [property.images[0].url] : [],
        },
        alternates: getAlternates(`/properties/${slug}`, lang),
    };
}

export default async function PropertyPage({
    params,
}: {
    params: Promise<{ lang: string; slug: string }>;
}) {
    const { lang, slug } = await params;
    const [property, amenities, englishAmenities, dict] = await Promise.all([
        getListingBySlug(slug, lang),
        getAmenities(lang),
        getAmenities('en'),
        getDictionary(lang as Locale),
    ]);

    if (!property) {
        notFound();
    }

    const { title, description } = listingCopy(property, lang as Locale);
    const url = `${SITE_URL}/${lang}/properties/${property.slug}`;

    // Build a simple id → name map for the client component
    const amenityMap: Record<number, string> = {};
    const used = new Set(property.amenityIds);
    for (const a of amenities) {
        if (!used.has(a.id)) continue;
        amenityMap[a.id] = a.name;
    }

    const englishAmenityMap: Record<number, string> = {};
    for (const a of englishAmenities) {
        if (!used.has(a.id)) continue;
        englishAmenityMap[a.id] = a.name;
    }

    return (
        <>
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'VacationRental',
                        identifier: String(property.id),
                        '@id': `${url}#rental`,
                        url,
                        name: title,
                        description,
                        image: property.images.map((img) => img.url),
                        address: {
                            '@type': 'PostalAddress',
                            addressLocality: property.city,
                            addressCountry: 'GR',
                        },
                        geo: {
                            '@type': 'GeoCoordinates',
                            latitude: property.lat,
                            longitude: property.lng,
                        },
                        containsPlace: {
                            '@type': 'Accommodation',
                            numberOfBedrooms: property.bedroomsNumber,
                            numberOfBathroomsTotal: property.bathroomsNumber,
                            occupancy: {
                                '@type': 'QuantitativeValue',
                                value: property.personCapacity,
                            },
                        },
                        petsAllowed: property.petsAllowed,
                        checkinTime: formatHour(property.checkInTimeStart),
                        checkoutTime: formatHour(property.checkOutTime),
                    }).replace(/</g, '\\u003c'),
                }}
            />
            <PropertyDetailClient
                property={{ ...property, name: title }}
                cover={property.images[0] && coverUrl(property.images[0].url)}
                lang={lang as Locale}
                amenityMap={amenityMap}
                englishAmenityMap={englishAmenityMap}
                dict={dict}
            />
        </>
    );
}
