import PostList from '@/components/PostList';
import { hipl } from '@/components/posts';
import { breadcrumbs, JsonLd, pageMeta } from '@/components/seo';
import { Rule } from '@/components/ui';

export const metadata = pageMeta({
  path: '/blog/',
  title: 'Vedic Astrology Blog: Jyotish & the Hindu Calendar | House of Mysteries',
  description: 'Short, clear reads on Jyotish (Vedic astrology), the Moon and the Hindu calendar from House of Mysteries.',
});

export default function Blog() {
  return (
    <>
      <JsonLd data={breadcrumbs(['Blog', '/blog/'])} />
      <section className="page-head wrap">
        <h1>Blog</h1>
        <Rule />
        <p>Short reads on Jyotish, the Moon and the Hindu calendar.</p>
      </section>
      <section className="wrap blog-list">
        <PostList />
        <p className="credit">
          Muskan is a contributor to{' '}
          <a href={hipl.url} target="_blank" rel="noopener">
            {hipl.series}
          </a>
          , the Jyotish series by {hipl.fullName} ({hipl.name}).
        </p>
      </section>
    </>
  );
}
