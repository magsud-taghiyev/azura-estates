import type { Metadata } from 'next';
import { Footer, TextLink } from '../components/layout';
import { path, t } from '../lib/i18n';
import './styles.css';

export const metadata: Metadata = { title: 'Page not found · AZURA Estates', robots: { index: false } };

export default function GlobalNotFound() {
  return <html lang="en"><body>
    <main className="entry wrap"><p className="eyebrow">404</p><h1>{t('en', 'notFound')}</h1>
      <TextLink href={path('en')}>{t('en', 'back')}</TextLink></main>
    <Footer locale="en" />
  </body></html>;
}
