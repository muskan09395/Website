import Link from 'next/link';
import { hipl, posts } from './posts';
import TithiWheel from './TithiWheel';

export default function PostList({ as: Heading = 'h2' }: { as?: 'h2' | 'h3' }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug} className="post">
          <TithiWheel />
          <div>
            <Heading>
              {/* this link covers the whole card */}
              <Link href={`/blog/${p.slug}/`}>{p.title}</Link>
            </Heading>
            <p>{p.summary}</p>
            <p className="credit">
              {p.minutes} min read, first published by {hipl.name}
            </p>
            <span className="btn btn-outline" aria-hidden="true">
              Read the article <span>→</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
