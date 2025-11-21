'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { getCopy } from '@/lib/i18n';
import { useLanguageStore, useThemeStore } from '@/lib/store';

export default function Header() {
  const { theme, toggleTheme } = useThemeStore();
  const { language, setLanguage } = useLanguageStore();
  const copy = getCopy(language);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => setLanguage(language === 'ru' ? 'en' : 'ru');

  return (
    <header className="header">
      <div className="nav">
        <Link href="/" title="Home">
          <span className="pill">Next + Zustand</span>
        </Link>
        <Link href="/">{copy.navBlogs}</Link>
        <Link href="/profile">{copy.navProfile}</Link>
        <Link href="/profile/edit">{copy.navEditProfile}</Link>
      </div>
      <div className="controls">
        <button className="control-btn" onClick={toggleTheme}>
          {copy.themeLabel}: {theme === 'light' ? 'Light' : 'Dark'}
        </button>
        <button className="control-btn" onClick={toggleLanguage}>
          {copy.languageLabel}: {language.toUpperCase()}
        </button>
      </div>
    </header>
  );
}
