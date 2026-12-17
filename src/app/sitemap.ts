import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteUrl';

/* The public website is a single page; its sections are anchors on it, so the sitemap lists the page once. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 }];
}
