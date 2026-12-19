import type { Metadata, Viewport } from 'next';
import { EB_Garamond } from 'next/font/google';
import Link from 'next/link';
import Header from '@/components/Header';
import MoonPhases from '@/components/MoonPhases';
import Sky from '@/components/Sky';
import { siteUrl } from '@/components/seo';
import './globals.css';

const garamond = EB_Garamond({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'House of Mysteries | Vedic Astrology with Muskan Gupta', template: '%s | House of Mysteries' },
  // Code from Google Search Console, if you verify the site with an HTML tag
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: '#050302', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={garamond.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Sky />
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <MoonPhases />
          <p className="caps">Align with the universe</p>
          <img className="footer-word" src="/images/wordmark.svg" alt="House of Mysteries" width={320} height={90} />
          <nav aria-label="Footer">
            <Link href="/">Home</Link>
            <Link href="/about/">About</Link>
            <Link href="/services/">Services</Link>
            <Link href="/blog/">Blog</Link>
            <Link href="/book/">Book</Link>
          </nav>
          <div className="horizon" aria-hidden="true" />
        </footer>
      </body>
    </html>
  );
}
