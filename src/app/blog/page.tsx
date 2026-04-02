import type { Metadata } from 'next';
import { getPosts, getCategories } from '@/lib/wordpress';
import type { WPPost, WPCategory } from '@/types/wordpress';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: 'Blog — Reflexiones y aprendizajes reales',
  description:
    'Artículos sobre crecimiento personal, autoconocimiento, proyectos digitales y construcción de una vida con intención.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    url: `${SITE_URL}/blog`,
    title: `Blog | ${SITE_NAME}`,
    description:
      'Artículos sobre crecimiento personal, autoconocimiento y proyectos digitales.',
  },
};

export default async function BlogPage() {
  let posts: WPPost[] = [];
  let categories: WPCategory[] = [];

  try {
    [posts, categories] = await Promise.all([
      getPosts({ per_page: 12 }),
      getCategories(),
    ]);
  } catch {
    // WordPress can be unavailable
  }

  return <BlogClient initialPosts={posts} categories={categories} />;
}
