'use client';

import Link from 'next/link';
import { useLang } from '@/context/LanguageContext';
import ArticleCard from '@/components/ArticleCard/ArticleCard';
import type { WPPost } from '@/types/wordpress';
import styles from './page.module.css';

interface HomeClientProps {
  posts: WPPost[];
  whatsappUrl: string;
}

export default function HomeClient({ posts, whatsappUrl }: HomeClientProps) {
  const { t } = useLang();

  return (
    <>
      {/* === RECENT POSTS === */}
      {posts.length > 0 && (
        <section className={`section ${styles.postsSection}`}>
          <div className="container">
            <header className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{t.home.recentPosts}</h2>
              <Link href="/blog" className={`btn btn--outline`}>
                {t.blog.title} →
              </Link>
            </header>
            <div className={styles.postsGrid}>
              {posts.map((post) => (
                <ArticleCard key={post.id} post={post} readMoreLabel={t.home.readMore} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* === ABOUT PREVIEW === */}
      <section className={`section ${styles.aboutSection}`}>
        <div className="container">
          <div className={styles.aboutInner}>
            <div className={styles.aboutDecor} aria-hidden="true">
              <span className={styles.aboutLine} />
            </div>
            <div className={styles.aboutContent}>
              <p className={styles.aboutLabel}>Sobre mí</p>
              <h2 className={styles.aboutTitle}>{t.home.aboutTitle}</h2>
              <p className={styles.aboutText}>{t.home.aboutText}</p>
              <Link href="/sobre-mi" className="btn btn--outline">
                {t.home.aboutCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* === CTA WHATSAPP === */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>{t.home.ctaTitle}</h2>
            <p className={styles.ctaText}>{t.home.ctaText}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <WhatsAppIcon />
              {t.home.ctaButton}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width="18"
      height="18"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
