import type { Metadata } from 'next';
import type { Locale } from '@/i18n-config';
import StayCollectionPage, { collectionMetadata } from '@/components/booking/StayCollectionPage';

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang } = await params;
    return collectionMetadata('centre', lang);
}

export default async function Page({ params }: Props) {
    const { lang } = await params;
    return <StayCollectionPage kind="centre" lang={lang} />;
}
