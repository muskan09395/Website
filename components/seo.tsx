import type { Metadata } from 'next';
import { contact, services } from './site';

// NEXT_PUBLIC_SITE_URL is for a custom domain. Render fills in RENDER_EXTERNAL_URL by itself.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || 'http://localhost:3000').replace(/\/+$/, '');
export const abs = (path: string) => siteUrl + path;

const shareImage = { url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'House of Mysteries' };

type Page = { path: string; title: string; description: string; canonical?: string; type?: 'website' | 'article' };

/** Title, description, canonical address and link preview for one page. */
export function pageMeta({ path, title, description, canonical, type = 'website' }: Page): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: { siteName: 'House of Mysteries', locale: 'en_IN', type, url: path, title, description, images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
  };
}

/** Structured data: facts about the page in the form search engines read. */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const ids = { business: abs('/#business'), muskan: abs('/about/#muskan'), site: abs('/#website') };
const instagram = `https://www.instagram.com/${contact.instagram}/`;

export const person = {
  '@type': 'Person',
  '@id': ids.muskan,
  name: 'Muskan Gupta',
  jobTitle: 'Vedic Astrologer',
  url: abs('/about/'),
  image: abs('/images/muskan.webp'),
  knowsAbout: ['Vedic astrology', 'Jyotish', 'Birth chart reading', 'Kundli'],
  worksFor: { '@id': ids.business },
};

export const business = {
  '@type': 'Organization',
  '@id': ids.business,
  name: 'House of Mysteries',
  description: 'Vedic astrology readings with Muskan Gupta.',
  url: abs('/'),
  logo: abs('/apple-icon.png'),
  image: abs(shareImage.url),
  email: contact.email,
  telephone: contact.phone.replace(/\s/g, ''),
  founder: { '@id': ids.muskan },
  sameAs: [instagram],
};

export const serviceList = services.map((s) => ({
  '@type': 'Service',
  '@id': abs(`/services/#${s.id}`),
  name: s.name,
  serviceType: 'Vedic astrology',
  description: s.text,
  url: abs(`/services/#${s.id}`),
  provider: { '@id': ids.business },
}));

export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});
