import type { Metadata } from 'next';
import { localeNames, locales, path } from '../../lib/i18n';
import { siteUrl } from '../../lib/model';

export const metadata: Metadata = {
  title: 'AZURA Estates',
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/az/', languages: { az: '/az/', en: '/en/', ru: '/ru/', 'x-default': '/' } },
  icons: { icon: '/branding/favicon.svg' }
};

const selectLocale = `try{var a=localStorage.getItem('azura.locale');location.replace('/'+(['az','ru','en'].includes(a)?a:'az')+'/'+location.search+location.hash)}catch{location.replace('/az/'+location.search+location.hash)}`;

export default function Entry() {
  return <main className="entry wrap">
    <script dangerouslySetInnerHTML={{ __html: selectLocale }} />
    <h1>AZURA Estates</h1>
    <nav aria-label="Dili seçin" className="category-bar">
      {locales.map(locale => <a key={locale} lang={locale} hrefLang={locale} href={path(locale)}>{localeNames[locale]}</a>)}
    </nav>
  </main>;
}
