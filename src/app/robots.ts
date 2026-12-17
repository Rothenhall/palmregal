import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteUrl';

/* Search engines may read the whole public site; the admin, the editor and the server endpoints stay out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
