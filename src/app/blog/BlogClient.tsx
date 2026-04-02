'use client';

import { useState } from 'react';
import { useLang } from '@/context/LanguageContext';
import ArticleCard from '@/components/ArticleCard/ArticleCard';
import type { WPPost, WPCategory } from '@/types/wordpress';
import styles from './blog.module.css';

interface BlogClientProps {
  initialPosts: WPPost[];
  categories: WPCategory[];
}

export default function BlogClient({ initialPosts, categories }: BlogClientProps) {
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  const filteredPosts = activeCategory
    ? initialPosts.filter((p) => p.categories.includes(activeCategory))
    : initialPosts;

  return (
    <div className={styles.page}>
      {/* === HEADER === */}
      <header className={styles.pageHeader}>
        <div className="container">
          <p className={styles.label}>Journal</p>
          <h1 className={styles.title}>{t.blog.title}</h1>
          <p className={styles.description}>{t.blog.description}</p>
        </div>
      </header>

      {/* === CATEGORIES FILTER === */}
      {categories.length > 0 && (
        <div className={styles.filterBar}>
          <div className="container">
            <div className={styles.filters}>
              <button
                className={`${styles.filterBtn} ${activeCategory === null ? styles.filterActive : ''}`}
                onClick={() => setActiveCategory(null)}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.filterActive : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === POSTS GRID === */}
      <section className={`section ${styles.postsSection}`}>
        <div className="container">
          {filteredPosts.length === 0 ? (
            <p className={styles.empty}>{t.blog.noPosts}</p>
          ) : (
            <div className={styles.grid}>
              {filteredPosts.map((post) => (
                <ArticleCard key={post.id} post={post} readMoreLabel={t.blog.readMore} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
