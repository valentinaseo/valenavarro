'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '@/context/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher/LanguageSwitcher';
import styles from './Header.module.css';

export default function Header() {
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Portal only works client-side
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const mobileOverlay = (
    <div
      className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      aria-hidden={!menuOpen}
    >
      <div className={styles.mobileMenuTop}>
        <Link href="/" className={styles.mobileLogo} onClick={closeMenu}>
          <span className={styles.logoText}>Vale Navarro</span>
        </Link>
        <button
          className={styles.closeBtn}
          onClick={closeMenu}
          aria-label="Cerrar menú"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <nav className={styles.mobileNav} aria-label="Navegación mobile">
        <Link href="/" className={styles.mobileNavLink} onClick={closeMenu}>
          {t.nav.home}
        </Link>
        <Link href="/blog" className={styles.mobileNavLink} onClick={closeMenu}>
          {t.nav.blog}
        </Link>
        <Link href="/sobre-mi" className={styles.mobileNavLink} onClick={closeMenu}>
          {t.nav.about}
        </Link>
        <Link href="/contacto" className={styles.mobileNavLink} onClick={closeMenu}>
          {t.nav.contact}
        </Link>
      </nav>

      <div className={styles.mobileLang}>
        <LanguageSwitcher />
      </div>
    </div>
  );

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoText}>Vale Navarro</span>
          </Link>

          {/* Desktop nav — untouched */}
          <nav className={styles.nav} aria-label="Navegación principal">
            <Link href="/" className={styles.navLink}>{t.nav.home}</Link>
            <Link href="/blog" className={styles.navLink}>{t.nav.blog}</Link>
            <Link href="/sobre-mi" className={styles.navLink}>{t.nav.about}</Link>
            <Link href="/contacto" className={styles.navLink}>{t.nav.contact}</Link>
          </nav>

          <div className={styles.actions}>
            <LanguageSwitcher />
            <button
              className={styles.menuToggle}
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Portal: renders directly into document.body, outside the header stacking context */}
      {mounted && createPortal(mobileOverlay, document.body)}
    </>
  );
}
