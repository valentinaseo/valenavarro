import type { Metadata } from 'next';
import { getPosts } from '@/lib/wordpress';
import type { WPPost } from '@/types/wordpress';
import Hero from '@/components/Hero/Hero';
import HomeClient from './HomeClient';
import { SITE_NAME, SITE_DESCRIPTION_ES, SITE_URL, WHATSAPP_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `${SITE_NAME} — Crecimiento personal, autoconocimiento y proyectos digitales`,
  description: SITE_DESCRIPTION_ES,
  alternates: { canonical: SITE_URL },
  openGraph: {
    url: SITE_URL,
    title: `${SITE_NAME} — Crecimiento personal y proyectos digitales`,
    description: SITE_DESCRIPTION_ES,
  },
};

export default async function HomePage() {
  let posts: WPPost[] = [];
  try {
    posts = await getPosts({ per_page: 3 });
  } catch {
    // WordPress puede no estar disponible en local
  }

  return (
    <>
      <Hero />
      <HomeClient posts={posts} whatsappUrl={WHATSAPP_URL} />
    </>
  );
}
