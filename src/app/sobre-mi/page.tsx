import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, WHATSAPP_URL } from '@/lib/constants';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'Sobre mí — Valentina Navarro',
  description:
    'Soy una mujer que se mueve por propósito. Aquí comparto mi proceso real de crecimiento personal, autoconocimiento y construcción de proyectos digitales.',
  alternates: { canonical: `${SITE_URL}/sobre-mi` },
  openGraph: {
    url: `${SITE_URL}/sobre-mi`,
    title: `Sobre mí | ${SITE_NAME}`,
    description:
      'Soy una mujer que se mueve por propósito. Crecimiento personal, autoconocimiento y proyectos digitales.',
  },
};

export default function SobreMiPage() {
  return <AboutClient whatsappUrl={WHATSAPP_URL} />;
}
