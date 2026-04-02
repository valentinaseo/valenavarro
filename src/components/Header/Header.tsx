'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLang } from '@/context/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher/LanguageSwitcher';
import styles from './Header.module.css';

export default function Header() {
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <span className={styles.logoText}>Vale Navarro</span>
        </Link>

        <nav
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Navegación principal"
        >
          <Link href="/" className={styles.navLink} onClick={closeMenu}>
            {t.nav.home}
          </Link>
          <Link href="/blog" className={styles.navLink} onClick={closeMenu}>
            {t.nav.blog}
          </Link>
          <Link href="/sobre-mi" className={styles.navLink} onClick={closeMenu}>
            {t.nav.about}
          </Link>
          <Link href="/contacto" className={styles.navLink} onClick={closeMenu}>
            {t.nav.contact}
          </Link>
          <div className={styles.navLangMobile}>
            <LanguageSwitcher />
          </div>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <button
            className={`${styles.menuToggle} ${menuOpen ? styles.menuOpen : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
