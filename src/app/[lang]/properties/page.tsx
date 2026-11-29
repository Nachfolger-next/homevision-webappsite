import { Metadata } from 'next';
import { getAlternates } from '@/lib/metadata';
import PropertiesClient from '@/components/booking/PropertiesClient';
import type { Locale } from '@/i18n-config';
import { getListingsWithPricing } from '@/lib/hostaway';
import { getDictionary } from '@/lib/get-dictionary';

export async function generateMetadata({ params }: { params: Promise<{ lang: Locale }> }): Promise<Metadata> {
    const { lang } = await params;
    return {
        title: 'Properties | Book Direct',
        description:
            'Browse and book premium vacation rentals in Thessaloniki, Chalkidiki, Athens, and the Greek Islands. Best rate guaranteed — book direct with Homevision.',
        alternates: getAlternates('/properties', lang),
    };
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

    return <PropertiesClient lang={lang as Locale} initialListings={listings} dict={dict} />;
}
