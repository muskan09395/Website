import type { MetadataRoute } from 'next';
import { posts } from '@/components/posts';
import { abs } from '@/components/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  // Articles first published elsewhere name that site as the original, so they stay out of the sitemap
  const own = posts.filter((p) => !p.source).map((p) => `/blog/${p.slug}/`);
  return ['/', '/about/', '/services/', '/blog/', '/book/', ...own].map((path) => ({ url: abs(path) }));
}
