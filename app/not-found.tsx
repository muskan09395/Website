import Link from 'next/link';
import { Rule } from '@/components/ui';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="page-head wrap">
      <h1>
        This page is <em>a mystery</em>
      </h1>
      <Rule />
      <p>We couldn’t find what you were looking for.</p>
      <Link href="/" className="btn btn-outline">
        Back to home
      </Link>
    </section>
  );
}
