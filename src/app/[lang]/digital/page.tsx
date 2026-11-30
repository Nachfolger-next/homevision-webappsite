import { pageMetadata } from '@/lib/seo';
import { type Locale } from '@/i18n-config';
import type { Metadata } from 'next';
import DigitalPageContent from '@/components/DigitalPageContent';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return pageMetadata('digital', lang);
}

export default async function DigitalPage({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;
    return <DigitalPageContent lang={lang} />;
}
