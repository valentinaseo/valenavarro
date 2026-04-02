'use client';

import Link from 'next/link';
import { useLang } from '@/context/LanguageContext';
import styles from './Footer.module.css';
import { SITE_NAME } from '@/lib/constants';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            {SITE_NAME}
          </Link>
          <p className={styles.tagline}>{t.footer.tagline}</p>
        </div>

        <nav className={styles.links} aria-label="Links del footer">
          <Link href="/blog" className={styles.link}>
            {t.footer.links.blog}
          </Link>
          <Link href="/sobre-mi" className={styles.link}>
            {t.footer.links.about}
          </Link>
          <Link href="/contacto" className={styles.link}>
            {t.footer.links.contact}
          </Link>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          © {year} {SITE_NAME}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
