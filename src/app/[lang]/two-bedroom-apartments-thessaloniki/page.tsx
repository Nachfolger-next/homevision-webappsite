import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { Locale } from '@/i18n-config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getListings } from '@/lib/hostaway';
import { listingCopy } from '@/lib/booking-copy';
import { getAlternates } from '@/lib/metadata';
import { SITE_URL, ogLocale } from '@/lib/seo';
import { coverUrl } from '@/lib/stay-cover';
import { collection, collectionPath, twoBedrooms } from '@/lib/two-bedroom';

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang } = await params;
    const { title, description } = collection[lang];
    const alternates = getAlternates(collectionPath, lang);
    return {
        title, description, alternates,
        openGraph: { title, description, url: alternates.canonical, locale: ogLocale(lang) },
    };
}

export default async function TwoBedroomsPage({ params }: Props) {
    const { lang } = await params;
    const copy = collection[lang];
    if (!process.env.HOSTAWAY_ACCOUNT_ID || !process.env.HOSTAWAY_CLIENT_SECRET) notFound();
    const stays = (await getListings(lang)).filter(twoBedrooms);
    if (!stays.length) notFound();
    // On these stays the second paragraph describes who sleeps where.
    const bedsInSecondParagraph = new Set([226961, 227094, 263225, 465070, 605605]);
    const items = stays.map(p => ({
        id: p.id, title: listingCopy(p, lang).title,
        href: `/${lang}/properties/${p.slug}`,
        image: p.images[0]?.url && coverUrl(p.images[0].url),
        capacity: copy.guests.replace('{n}', String(p.personCapacity)),
        details: p.description.split('\n\n')[bedsInSecondParagraph.has(p.id) ? 1 : 0] || p.description.split('\n\n')[0],
    }));
    const list = {
        '@context': 'https://schema.org', '@type': 'ItemList',
        name: copy.title, numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem', position: index + 1, name: item.title, url: SITE_URL + item.href,
        })),
    };
    return (
        <>
            <Header lang={lang} theme="dark" mode="guest" />
            <main>
                <script type="application/ld+json" dangerouslySetInnerHTML={{
                    __html: JSON.stringify(list).replace(/</g, '\\u003c'),
                }} />
                <section className="bg-[#13242E] text-white pt-32 pb-14 md:pt-40">
                    <div className="container">
                        <Link className="text-sm underline underline-offset-4" href={`/${lang}/properties`}>{copy.all}</Link>
                        <h1 className="font-serif text-4xl md:text-6xl my-6 max-w-4xl">{copy.title}</h1>
                        <p className="max-w-2xl text-white/90 leading-relaxed">{copy.guide}</p>
                    </div>
                </section>
                <div className="container grid gap-8 md:grid-cols-2 !py-12">
                    {items.map((item, index) => (
                        <Link key={item.id} href={item.href} prefetch={false}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                            {item.image && <div className="relative aspect-[16/9]">
                                <Image alt={item.title} src={item.image} fill className="object-cover"
                                    loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} />
                            </div>}
                            <div className="p-6">
                                <p className="text-sm text-[var(--color-accent-dark)]">{item.capacity}</p>
                                <h2 className="font-serif text-2xl my-3">{item.title}</h2>
                                <p className="leading-relaxed text-sm">{item.details}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
            <Footer lang={lang} />
        </>
    );
}
