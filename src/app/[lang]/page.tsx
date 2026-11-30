import { pageMetadata } from '@/lib/seo';
import { type Locale } from '../../i18n-config';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import RevenueCalculator from '@/components/RevenueCalculator';
import ServiceBundles from '@/components/ServiceBundles';
import TransparencySection from '@/components/TransparencySection';
import PortfolioHighlight from '@/components/PortfolioHighlight';
import Testimonials from '@/components/Testimonials';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';
import MobileStickyCTA from '@/components/MobileStickyCTA';

import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return pageMetadata('home', lang);
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  
  const landingSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Homevision Premium Property Management',
    url: 'https://www.homevision.gr'
  };

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingSchema) }} />
      <Header lang={lang} theme="dark" />
      <Hero lang={lang} />
      <TrustBar lang={lang} />
      <RevenueCalculator lang={lang} />
      <ServiceBundles lang={lang} />
      <TransparencySection lang={lang} />
      <PortfolioHighlight lang={lang} />
      <Testimonials lang={lang} />
      <CallToAction lang={lang} />
      <Footer lang={lang} />
      <MobileStickyCTA lang={lang} />
    </main>
  );
}
