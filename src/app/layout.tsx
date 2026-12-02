import type { Metadata, Viewport } from 'next';
import {
  Hanken_Grotesk,
  IBM_Plex_Mono,
  Instrument_Serif,
  Tiro_Telugu,
} from 'next/font/google';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const tiroTelugu = Tiro_Telugu({
  subsets: ['telugu'],
  weight: ['400'],
  variable: '--font-telugu',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ashvas-events.vercel.app'),
  title: 'Ashvas Events — Fresh Flower Decor & Silver Cradles, Hyderabad',
  description:
    'Ashvas Events (Ashvas Creations Pvt. Ltd.) styles fresh-flower stages, handcrafted silver & carved teak cradles, Barasala, Sreemantham baby showers, engagements, and opening-lotus name reveals across Hyderabad.',
  keywords: [
    'Ashvas Events Hyderabad',
    'Barasala Decor Hyderabad',
    'Silver Cradle Rental Hyderabad',
    'Sreemantham Baby Shower Decor',
    'Engagement Stage Decor Hyderabad',
    'Opening Lotus Name Reveal',
    'Cold Pyro Hyderabad',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Ashvas Events',
    title: 'Ashvas Events — Fresh Flower Decor & Silver Cradles, Hyderabad',
    description:
      'Handcrafted silver cradles, fresh dawn florals, opening-lotus name reveals, and warm family setups across Hyderabad.',
    images: ['/images/client/grand-crescent-chandelier-stage.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1026',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${hankenGrotesk.variable} ${ibmPlexMono.variable} ${tiroTelugu.variable}`}
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
