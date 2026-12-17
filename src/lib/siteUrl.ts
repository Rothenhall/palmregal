/* The live address of the website, used for link previews, the canonical link, robots.txt and the sitemap.
   Set NEXT_PUBLIC_SITE_URL in Vercel to the real domain; without it the live domain is assumed, so a preview or
   share card never points at a vercel.app copy. On a developer's computer it is localhost. */
const fallback = process.env.NODE_ENV === 'production' ? 'https://www.palmregalresort.com' : 'http://localhost:3000';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || fallback).replace(/\/+$/, '');
