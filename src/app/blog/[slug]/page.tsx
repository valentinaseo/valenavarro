import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { WPPost } from '@/types/wordpress';
import Image from 'next/image';
import Link from 'next/link';
import {
  getPostBySlug,
  getPosts,
  getFeaturedImageUrl,
  getFeaturedImageAlt,
  getPostCategories,
  formatDate,
  stripHtml,
} from '@/lib/wordpress';
import { SITE_NAME, SITE_URL, WHATSAPP_URL } from '@/lib/constants';
import styles from './post.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);

  if (!post) {
    return { title: 'Artículo no encontrado' };
  }

  const imageUrl = getFeaturedImageUrl(post);
  const description = stripHtml(post.excerpt.rendered).substring(0, 160);

  return {
    title: stripHtml(post.title.rendered),
    description,
    alternates: { canonical: `${SITE_URL}/blog/${slug}` },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/blog/${slug}`,
      title: stripHtml(post.title.rendered),
      description,
      publishedTime: post.date,
      modifiedTime: post.modified,
      siteName: SITE_NAME,
      ...(imageUrl && {
        images: [{ url: imageUrl, alt: getFeaturedImageAlt(post) }],
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: stripHtml(post.title.rendered),
      description,
      ...(imageUrl && { images: [imageUrl] }),
    },
  };
}

export async function generateStaticParams() {
  try {
    const posts = await getPosts({ per_page: 50 });
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  let post: WPPost | null | undefined;
  let relatedPosts: WPPost[] = [];

  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  if (!post) notFound();

  try {
    const allPosts = await getPosts({ per_page: 4 });
    relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);
  } catch {
    // optional
  }

  const imageUrl = getFeaturedImageUrl(post);
  const imageAlt = getFeaturedImageAlt(post);
  const categories = getPostCategories(post);
  const date = formatDate(post.date);

  return (
    <article className={styles.page}>
      {/* === HEADER === */}
      <header className={styles.header}>
        <div className="container container--content">
          <Link href="/blog" className={styles.backLink}>
            ← Volver al blog
          </Link>

          {categories.length > 0 && (
            <div className={styles.categories}>
              {categories.map((cat) => (
                <span key={cat.id} className={styles.category}>
                  {cat.name}
                </span>
              ))}
            </div>
          )}

          <h1
            className={styles.title}
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />

          <time className={styles.date} dateTime={post.date}>
            Publicado el {date}
          </time>
        </div>
      </header>

      {/* === FEATURED IMAGE === */}
      {imageUrl && (
        <div className={styles.imageWrapper}>
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1140px) 100vw, 1140px"
            className={styles.image}
          />
        </div>
      )}

      {/* === CONTENT === */}
      <div className={`container container--content ${styles.contentWrapper}`}>
        <div
          className={`prose ${styles.content}`}
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        {/* === IN-ARTICLE CTA === */}
        <aside className={styles.cta}>
          <p className={styles.ctaLabel}>¿Te resonó este artículo?</p>
          <h2 className={styles.ctaTitle}>Si quieres conversar, estoy aquí.</h2>
          <p className={styles.ctaText}>
            Puedes escribirme directamente por WhatsApp. Sin formularios, sin esperas.
            Solo una conversación real.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            Escribirme por WhatsApp
          </a>
        </aside>
      </div>

      {/* === RELATED POSTS === */}
      {relatedPosts.length > 0 && (
        <section className={styles.related}>
          <div className="container">
            <h2 className={styles.relatedTitle}>También te puede interesar</h2>
            <div className={styles.relatedGrid}>
              {relatedPosts.map((rp) => {
                const rImg = getFeaturedImageUrl(rp);
                return (
                  <Link key={rp.id} href={`/blog/${rp.slug}`} className={styles.relatedCard}>
                    {rImg && (
                      <div className={styles.relatedImageWrapper}>
                        <Image
                          src={rImg}
                          alt={getFeaturedImageAlt(rp)}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className={styles.relatedImage}
                        />
                      </div>
                    )}
                    <div className={styles.relatedContent}>
                      <h3
                        className={styles.relatedPostTitle}
                        dangerouslySetInnerHTML={{ __html: rp.title.rendered }}
                      />
                      <span className={styles.relatedDate}>{formatDate(rp.date)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
