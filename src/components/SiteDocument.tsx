import 'lenis/dist/lenis.css';
import '@/app/globals.css';
import { SiteChrome } from '@/components/SiteChrome';
import { content as siteContent } from '@/content/site';
import type { SiteContent } from '@/content/types';
import { DRAFT, telHref } from '@/lib/book';

const jsonLd = (c: SiteContent) => ({
  '@context': 'https://schema.org', '@type': 'LodgingBusiness', name: 'Palm Regal Resort Homestay',
  address: { '@type': 'PostalAddress', streetAddress: '1 Park Avenue, Adjt. Zone by the Park', addressLocality: 'Gopalpur on Sea', addressRegion: 'Odisha', postalCode: '761002', addressCountry: 'IN' },
  telephone: telHref(c.general.phone).replace('tel:', ''), email: c.general.email, checkinTime: '12:00', checkoutTime: '10:00', petsAllowed: true,
  amenityFeature: ['Swimming pool', 'Gym', 'Restaurant', 'Kitchenette', 'Parking', 'Wi-Fi'].map(n => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
});

/* Google Tag Manager (container GTM-WNB5F6XS). Only on the deployed public site: never in local development, the
   admin or the editor's preview, so staff and test visits are not counted. */
const GTM_ID = 'GTM-WNB5F6XS';
const ANALYTICS = process.env.NODE_ENV === 'production';
const GTM_BOOT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`;

/* Fonts, the motion switch and structured data (and, on the public site, analytics). Shared by the public document and
   the editor's preview. */
export function SiteHead({ content = siteContent, analytics = false }: { content?: SiteContent; analytics?: boolean }) {
  return (
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..500,0..100;1,9..144,300..500,0..100&family=Figtree:ital,wght@0,400;0,500;0,600;1,400&display=swap" />
      <script dangerouslySetInnerHTML={{ __html: "(function(){var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');})();" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(content)) }} />
      {analytics && ANALYTICS && <>
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: GTM_BOOT }} />
      </>}
    </head>
  );
}

/* The public document shell (html, fonts, header, footer, motion). Shared by the site layout and the global 404. */
export function SiteDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <SiteHead analytics />
      <body className={DRAFT ? 'draft' : undefined}>
        {ANALYTICS && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>}
        <SiteChrome content={siteContent}>{children}</SiteChrome>
      </body>
    </html>
  );
}
