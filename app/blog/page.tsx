import type { Metadata } from 'next';
import PostList from '@/components/PostList';
import { hipl } from '@/components/posts';
import { Rule } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Reading on Jyotish, Vedic astrology and the Hindu calendar, from House of Mysteries and HIPL.',
};

export default function Blog() {
  return (
    <>
      <section className="page-head wrap">
        <h1>
          Stories from <em>the sky</em>
        </h1>
        <Rule />
        <p>
          Muskan is a contributor to{' '}
          <a className="inline" href={hipl.url} target="_blank" rel="noopener">
            {hipl.series}
          </a>
          , the Jyotish series by {hipl.fullName} ({hipl.name}). New pieces from it appear here.
        </p>
      </section>
      <section className="wrap blog-list">
        <PostList />
      </section>
    </>
  );
}
