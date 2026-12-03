import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/model';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/az/404/', '/ru/404/', '/en/404/'] }, sitemap: `${siteUrl}/sitemap.xml` };
}
