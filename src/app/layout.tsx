import type { Metadata, Viewport } from 'next';
import { Cinzel, Inter, Noto_Sans_Telugu, Pinyon_Script, Playfair_Display } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { BRAND, FAQS } from '@/data/ashvas';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-logo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const pinyon = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
});

const telugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  weight: ['400', '500'],
  variable: '--font-telugu',
  display: 'swap',
});

// Demo carries a real business name: keep it out of search until the owner signs
export const metadata: Metadata = {
  metadataBase: new URL('https://ashvas-events.vercel.app'),
  title: 'Ashvas Events — Hyderabad',
  description:
    'Fresh flower stages, handcrafted silver cradles, Barasala, Sreemantham baby showers, engagements, and opening-lotus name reveals across Hyderabad.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Ashvas Events',
    title: 'Ashvas Events — Hyderabad',
    description:
      'Every detail, strung together. Fresh floral decor and handcrafted silver cradles in Hyderabad.',
    images: ['/images/client/grand-crescent-chandelier-stage.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
  robots: { index: false, follow: false },
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND.name,
    legalName: BRAND.legalName,
    description:
      'Cradle ceremony, baby shower, engagement and name reveal decor across Hyderabad.',
    telephone: BRAND.phoneRaw,
    email: BRAND.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Railway Stn Road, Near Hanuman Temple, Machabollaram',
      addressLocality: 'Hyderabad',
      postalCode: '500010',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 17.5133794, longitude: 78.514259 },
    areaServed: 'Hyderabad',
    sameAs: [BRAND.instagramUrl],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
];

export const viewport: Viewport = {
  themeColor: '#FAF7F0',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cinzel.variable} ${inter.variable} ${pinyon.variable} ${telugu.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
