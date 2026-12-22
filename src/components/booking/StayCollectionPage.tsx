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
import { collectionPaths, collectionStays, parkingStay, stayCollectionCopy, type CollectionKind } from '@/lib/stay-collections';
import { collection as bedroomsCopy, collectionPath as bedroomsPath, twoBedrooms } from '@/lib/two-bedroom';

export function collectionMetadata(kind: CollectionKind, lang: Locale): Metadata {
    const { title, description } = stayCollectionCopy[lang][kind];
    const alternates = getAlternates(collectionPaths[kind], lang);
    return { title, description, alternates, openGraph: { title, description, url: alternates.canonical, locale: ogLocale(lang) } };
}

export default async function StayCollectionPage({ kind, lang }: { kind: CollectionKind; lang: Locale }) {
    if (!process.env.HOSTAWAY_ACCOUNT_ID || !process.env.HOSTAWAY_CLIENT_SECRET) notFound();
    const listings = await getListings(lang);
    const stays = collectionStays(listings, kind, lang);
    if (stays.length < 2) notFound();
    const copy = stayCollectionCopy[lang];
    const content = copy[kind];
    const parking = parkingStay(listings, lang);
    const sibling = kind === 'family' ? 'centre' : 'family';
    const list = {
        '@context': 'https://schema.org', '@type': 'ItemList',
        name: content.title, numberOfItems: stays.length,
        itemListElement: stays.map((p, index) => ({
            '@type': 'ListItem', position: index + 1, name: listingCopy(p, lang).title,
            url: SITE_URL + `/${lang}/properties/${p.slug}`,
        })),
    };
    return (
        <>
            <Header lang={lang} theme="dark" mode="guest" />
            <main>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list).replace(/</g, '\\u003c') }} />
                <section className="bg-[#13242E] text-white pt-32 pb-14 md:pt-40">
                    <div className="container">
                        <Link className="text-sm underline underline-offset-4" href={`/${lang}/properties`}>{copy.all}</Link>
                        <h1 className="font-serif text-4xl md:text-6xl my-6 max-w-4xl">{content.title}</h1>
                        <p className="max-w-3xl text-white/90 leading-relaxed">{content.guide}</p>
                        <p className="max-w-3xl text-white/90 leading-relaxed mt-4">{copy.direct}</p>
                    </div>
                </section>
                <div className="container grid gap-8 md:grid-cols-2 !py-12">
                    {stays.map((p, index) => {
                        const title = listingCopy(p, lang).title;
                        const paragraphs = p.description.split('\n\n');
                        const detail = kind === 'family' && ![511904].includes(p.id) ? paragraphs[1] || paragraphs[0] : p.id === 504325 ? paragraphs.slice(0, 2).join(' ') : paragraphs[0];
                        return (
                            <Link key={p.id} href={`/${lang}/properties/${p.slug}`} prefetch={false}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                                {p.images[0]?.url && <div className="relative aspect-[16/9]">
                                    <Image alt={title} src={coverUrl(p.images[0].url)} fill className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} />
                                </div>}
                                <div className="p-6">
                                    <p className="text-sm text-[var(--color-accent-dark)]">
                                        {copy.guests.replace('{n}', String(p.personCapacity))} · {p.bedroomsNumber === 0 ? copy.studio : copy.bedrooms.replace('{n}', String(p.bedroomsNumber))}
                                    </p>
                                    <h2 className="font-serif text-2xl my-3">{title}</h2>
                                    <p className="leading-relaxed text-sm">{detail}</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
                <section className="container !pb-16 max-w-4xl">
                    <h2 className="font-serif text-3xl mb-4">{content.tipTitle}</h2>
                    <p className="leading-relaxed mb-6">{content.tip}</p>
                    <div className="flex flex-wrap gap-4 text-sm underline underline-offset-4 text-[var(--color-accent-dark)]">
                        {parking && <Link href={`/${lang}/properties/${parking.slug}`}>{copy.parking}</Link>}
                        {collectionStays(listings, sibling, lang).length >= 2 && <Link href={`/${lang}${collectionPaths[sibling]}`}>{copy[sibling].title}</Link>}
                        {listings.some(twoBedrooms) && <Link href={`/${lang}${bedroomsPath}`}>{bedroomsCopy[lang].link}</Link>}
                        <Link href={`/${lang}/properties`}>{copy.all}</Link>
                    </div>
                </section>
            </main>
            <Footer lang={lang} />
        </>
    );
}
