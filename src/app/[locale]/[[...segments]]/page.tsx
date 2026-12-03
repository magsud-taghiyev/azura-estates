import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '../../../components/layout';
import { Header } from '../../../components/navigation';
import { describeRoute, SitePage } from '../../../components/pages';
import { isLocale, locales, path, t } from '../../../lib/i18n';
import { contentRoutes } from '../../../lib/model';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap(locale => contentRoutes.map(route => ({ locale, segments: route ? route.split('/') : [] })));
}

type Props = PageProps<'/[locale]/[[...segments]]'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, segments } = await params;
  const route = segments?.join('/') ?? '';
  if (!isLocale(locale) || !contentRoutes.includes(route)) return { robots: { index: false } };
  const { title, description, image } = describeRoute(locale, route);
  const fullTitle = route ? `${title} · AZURA Estates` : title;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path(locale, route),
      languages: { ...Object.fromEntries(locales.map(item => [item, path(item, route)])), 'x-default': path('az', route) }
    },
    openGraph: {
      title: fullTitle, description, url: path(locale, route), siteName: 'AZURA Estates',
      locale: { az: 'az_AZ', ru: 'ru_RU', en: 'en_GB' }[locale],
      images: [{ url: image ? `/images/${image}.webp` : '/branding/social-preview.jpg', alt: title }]
    },
    robots: route === '404' ? { index: false, follow: false } : undefined
  };
}

export default async function LocalizedPage({ params }: Props) {
  const { locale, segments } = await params;
  const route = segments?.join('/') ?? '';
  if (!isLocale(locale) || !contentRoutes.includes(route)) notFound();
  return <div className="site-shell">
    <a className="skip-link" href="#main">{t(locale, 'skip')}</a>
    <Header locale={locale} route={route} />
    <main id="main"><SitePage locale={locale} route={route} /></main>
    <Footer locale={locale} />
  </div>;
}
