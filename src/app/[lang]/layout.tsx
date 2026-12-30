import { SITE_URL, OG_IMAGE } from '@/lib/seo';
import type { Metadata } from 'next';
import { Manrope, Cormorant_Garamond, Noto_Sans_Hebrew, Source_Serif_4 } from 'next/font/google';
import '../globals.css';
import { i18n } from '../../i18n-config';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import FacebookPixel from '@/components/FacebookPixel';
import CookieConsent from '@/components/CookieConsent';

const manrope = Manrope({
  subsets: ['latin', 'greek', 'cyrillic'],
  variable: '--font-manrope',
});
const cormorant = Cormorant_Garamond({
  preload: false,
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant-garamond',
});
const sourceSerif = Source_Serif_4({
  preload: false,
  subsets: ['latin', 'greek', 'cyrillic'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-source-serif',
});
const notoHebrew = Noto_Sans_Hebrew({
  preload: false,
  subsets: ['hebrew'],
  variable: '--font-hebrew',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Homevision | Premium Property Management in Greece',
    template: '%s | Homevision',
  },
  description: 'Luxury short-term rental management and digital guest experiences across Thessaloniki, Chalkidiki, Athens, and the Greek Islands.',
  openGraph: {
    siteName: 'Homevision',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

import SmoothScroll from '@/components/SmoothScroll';

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dir = lang === 'he' ? 'rtl' : 'ltr';
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://www.homevision.gr',
    name: 'Homevision',
    legalName: 'Homevision IKE',
    description: 'Premium short-term rental property management in Greece.',
    url: 'https://www.homevision.gr',
    logo: 'https://www.homevision.gr/logo-color.png',
    image: 'https://www.homevision.gr/og-image.png',
    telephone: '+306949413865',
    email: 'info@homevision.gr',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Edmondou Rostan 9',
      addressLocality: 'Thessaloniki',
      postalCode: '54641',
      addressCountry: 'GR',
    },
    sameAs: ['https://www.facebook.com/profile.php?id=100092461160837'],
    areaServed: [
      { '@type': 'City', name: 'Thessaloniki' },
      { '@type': 'City', name: 'Peraia' },
      { '@type': 'AdministrativeArea', name: 'Chalkidiki' },
      { '@type': 'City', name: 'Athens' },
    ],
  };

  return (
    <html lang={lang} dir={dir} className={`${manrope.variable} ${cormorant.variable} ${sourceSerif.variable} ${notoHebrew.variable}`}>
      <head>
        <meta name="business-profile-verification" content="VOFLkbwVU3gBTyNmgU2ccPiJf4m-6Q-9qLqbcLUCoT8" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </head>
      <body className={manrope.className}>
        <GoogleAnalytics />
        <FacebookPixel />
        <SmoothScroll />
        {children}
        <CookieConsent lang={lang} />
      </body>
    </html>
  );
}


