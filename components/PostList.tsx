import Link from 'next/link';
import { hipl, posts } from './posts';

export default function PostList({ as: Heading = 'h2' }: { as?: 'h2' | 'h3' }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <Heading>
            <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
          </Heading>
          <div>
            <p>{p.summary}</p>
            <p className="credit">
              From{' '}
              <a href={p.source} target="_blank" rel="noopener">
                {hipl.name}
              </a>
              . {p.minutes} min read.
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
