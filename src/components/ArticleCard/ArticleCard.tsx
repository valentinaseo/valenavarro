import Link from 'next/link';
import Image from 'next/image';
import type { WPPost } from '@/types/wordpress';
import {
  getFeaturedImageUrl,
  getFeaturedImageAlt,
  getPostCategories,
  formatDate,
  stripHtml,
} from '@/lib/wordpress';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
  post: WPPost;
  readMoreLabel?: string;
}

export default function ArticleCard({ post, readMoreLabel = 'Leer artículo →' }: ArticleCardProps) {
  const imageUrl = getFeaturedImageUrl(post);
  const imageAlt = getFeaturedImageAlt(post);
  const categories = getPostCategories(post);
  const excerpt = stripHtml(post.excerpt.rendered).substring(0, 160) + '…';
  const date = formatDate(post.date);

  return (
    <article className={styles.card}>
      <Link href={`/blog/${post.slug}`} className={styles.imageLink} tabIndex={-1} aria-hidden="true">
        <div className={styles.imageWrapper}>
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={styles.image}
            />
          ) : (
            <div className={styles.imagePlaceholder} aria-hidden="true" />
          )}
        </div>
      </Link>

      <div className={styles.content}>
        {categories.length > 0 && (
          <div className={styles.categories}>
            {categories.slice(0, 2).map((cat) => (
              <span key={cat.id} className={styles.category}>
                {cat.name}
              </span>
            ))}
          </div>
        )}

        <h2 className={styles.title}>
          <Link href={`/blog/${post.slug}`} className={styles.titleLink}>
            <span dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
          </Link>
        </h2>

        <p className={styles.excerpt}>{excerpt}</p>

        <div className={styles.footer}>
          <time className={styles.date} dateTime={post.date}>
            {date}
          </time>
          <Link href={`/blog/${post.slug}`} className={styles.readMore}>
            {readMoreLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
