import Link from 'next/link';
import { hipl, posts } from './posts';
import { breadcrumbs, JsonLd, pageMeta } from './seo';
import { BookButton, Rule } from './ui';

const find = (slug: string) => posts.find((p) => p.slug === slug)!;

export function articleMeta(slug: string) {
  const post = find(slug);
  return pageMeta({
    path: `/blog/${slug}/`,
    title: `${post.title} | House of Mysteries`,
    description: post.summary,
    canonical: post.source, // tells Google that HIPL has the original
    type: 'article',
  });
}

export default function Article({ slug, lede, children }: { slug: string; lede: string; children: React.ReactNode }) {
  const post = find(slug);
  const others = posts.filter((p) => p.slug !== slug);
  return (
    <article className="article wrap">
      <JsonLd data={breadcrumbs(['Blog', '/blog/'], [post.title, `/blog/${slug}/`])} />
      <header>
        <Link href="/blog/" className="back">
          <span aria-hidden="true">←</span> All articles
        </Link>
        <h1>{post.title}</h1>
        <p className="lede">{lede}</p>
        <p className="credit">
          {post.minutes} min read, first published by{' '}
          <a href={post.source} target="_blank" rel="noopener">
            {hipl.name}
          </a>
        </p>
        <Rule />
      </header>
      <div className="prose">{children}</div>
      <p className="origin credit">
        This article first appeared in {hipl.series}, a series by {hipl.fullName}.{' '}
        <a href={post.source} target="_blank" rel="noopener">
          Read the original on {hipl.name}
        </a>
      </p>
      {others.length > 0 && (
        <nav className="next" aria-label="More articles">
          {others.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}/`}>
              <span>Read next</span>
              {p.title}
            </Link>
          ))}
        </nav>
      )}
      <aside className="article-end">
        <h2>Curious about your own chart?</h2>
        <p>Muskan can read it with you.</p>
        <BookButton />
      </aside>
    </article>
  );
}
