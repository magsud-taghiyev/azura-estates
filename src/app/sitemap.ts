import type { MetadataRoute } from 'next';
import { locales, path } from '../lib/i18n';
import { contentRoutes, siteUrl } from '../lib/model';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => contentRoutes.filter(route => route !== '404').map(route => ({
    url: siteUrl + path(locale, route),
    alternates: { languages: Object.fromEntries(locales.map(item => [item, siteUrl + path(item, route)])) }
  })));
}
