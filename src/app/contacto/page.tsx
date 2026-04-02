import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, WHATSAPP_URL } from '@/lib/constants';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contacto — Hablemos',
  description:
    'La mejor forma de conectar conmigo es directamente por WhatsApp. Sin formularios. Una conversación real.',
  alternates: { canonical: `${SITE_URL}/contacto` },
  openGraph: {
    url: `${SITE_URL}/contacto`,
    title: `Contacto | ${SITE_NAME}`,
    description: 'Conecta conmigo directamente por WhatsApp.',
  },
};

export default function ContactoPage() {
  return <ContactClient whatsappUrl={WHATSAPP_URL} />;
}
