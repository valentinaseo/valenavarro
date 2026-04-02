import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import WhatsAppButton from '@/components/WhatsAppButton/WhatsAppButton';
import './globals.css';
import { SITE_NAME, SITE_DESCRIPTION_ES, SITE_URL } from '@/lib/constants';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Crecimiento personal, autoconocimiento y proyectos digitales`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION_ES,
  keywords: [
    'crecimiento personal',
    'autoconocimiento',
    'marca personal',
    'SEO',
    'contenido',
    'proyectos digitales',
    'vida con intención',
    'emprender',
  ],
  authors: [{ name: 'Valentina Navarro' }],
  creator: 'Valentina Navarro',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    alternateLocale: ['en_US'],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Crecimiento personal y proyectos digitales`,
    description: SITE_DESCRIPTION_ES,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Crecimiento personal y proyectos digitales`,
    description: SITE_DESCRIPTION_ES,
    creator: '@valenavarro',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'es-CO': SITE_URL,
      'en-US': `${SITE_URL}/en`,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfairDisplay.variable} ${dmSans.variable}`}>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
