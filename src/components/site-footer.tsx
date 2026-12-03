'use client';

import Link from 'next/link';
import { useLocale } from './locale-provider';

export function SiteFooter() {
  const { t } = useLocale();
  return (
    <footer className="site-footer">
      <Link className="footer-brand" href="/">OnlyDucks</Link>
      <span>{t('footerTagline')}</span>
      <span>{t('earlyPreview')}</span>
    </footer>
  );
}
