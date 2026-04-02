'use client';

import { useLang } from '@/context/LanguageContext';
import styles from './LanguageSwitcher.module.css';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div className={styles.switcher} role="group" aria-label="Selector de idioma">
      <button
        className={`${styles.btn} ${lang === 'es' ? styles.active : ''}`}
        onClick={() => setLang('es')}
        aria-pressed={lang === 'es'}
        lang="es"
      >
        ES
      </button>
      <span className={styles.divider} aria-hidden="true">·</span>
      <button
        className={`${styles.btn} ${lang === 'en' ? styles.active : ''}`}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        lang="en"
      >
        EN
      </button>
    </div>
  );
}
