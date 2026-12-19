'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  ['/about/', 'About'],
  ['/services/', 'Services'],
  ['/blog/', 'Blog'],
  ['/book/', 'Book'],
];

export default function Header() {
  const path = usePathname().replace(/\/?$/, '/');
  const [floating, setFloating] = useState(false);

  // Open bar at the top of the page, floating pill once you scroll
  useEffect(() => {
    const update = () => setFloating(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={floating ? 'header floating' : 'header'}>
      <Link href="/" className="brand" aria-label="House of Mysteries, home">
        <img src="/images/logo.svg" alt="" width={54} height={54} />
        <img className="brand-word" src="/images/wordmark.svg" alt="" width={150} height={42} />
      </Link>
      <nav aria-label="Main">
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(href) ? 'true' : undefined}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
