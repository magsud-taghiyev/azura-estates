import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '../../lib/i18n';
import { siteUrl } from '../../lib/model';
import '../styles.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: '/branding/favicon.svg', apple: '/branding/apple-touch-icon.png' }
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale}><body>{children}</body></html>;
}
