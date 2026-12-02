import type { Metadata, Viewport } from 'next';
import { Cinzel, Inter, Playfair_Display } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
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
};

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
      className={`${playfair.variable} ${cinzel.variable} ${inter.variable}`}
    >
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
