import Link from 'next/link';
import Kundli from '@/components/Kundli';
import PostList from '@/components/PostList';
import { business, ids, JsonLd, pageMeta, person, siteUrl } from '@/components/seo';
import { BookButton, ContactLinks, Rule, ServiceStrip } from '@/components/ui';

export const metadata = pageMeta({
  path: '/',
  title: 'Vedic Astrologer Muskan Gupta | House of Mysteries',
  description:
    'Vedic astrology readings with Muskan Gupta: birth chart (kundli) reading, career guidance, love and relationships, and personalised horoscopes. Book on WhatsApp.',
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            business,
            person,
            { '@type': 'WebSite', '@id': ids.site, name: 'House of Mysteries', url: `${siteUrl}/`, inLanguage: 'en', publisher: { '@id': ids.business } },
          ],
        }}
      />
      <section className="hero">
        <div className="hero-cloud hero-cloud-l" aria-hidden="true" />
        <div className="hero-cloud hero-cloud-r" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-text">
            <h1>
              Your stars hold the <em>answers.</em>
            </h1>
            <p className="hero-what">Vedic astrology readings with Muskan Gupta</p>
            <Rule />
            <p className="caps">Discover • Decipher • Align</p>
            <BookButton />
          </div>
          <div className="hero-moon">
            <svg viewBox="0 0 600 600" aria-hidden="true">
              <defs>
                <linearGradient id="limb" x1="0" y1="0" x2="0.35" y2="1">
                  <stop offset="0" stopColor="#fff0d2" />
                  <stop offset="0.45" stopColor="#efbe72" />
                  <stop offset="1" stopColor="#8a5a2a" />
                </linearGradient>
                <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="20" />
                </filter>
                <filter id="grain" x="0" y="0" width="100%" height="100%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="8" />
                  <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.13  0 0 0 0 0.04  1.9 0 0 0 -0.72" />
                  <feComposite in2="SourceGraphic" operator="in" />
                </filter>
              </defs>
              <path className="halo" filter="url(#glow)" fill="#d9974a" d="M372 30A280 280 0 1 0 372 570A272 272 0 1 1 372 30Z" />
              <path fill="url(#limb)" d="M372 30A280 280 0 1 0 372 570A272 272 0 1 1 372 30Z" />
              <path filter="url(#grain)" d="M372 30A280 280 0 1 0 372 570A272 272 0 1 1 372 30Z" />
            </svg>
            <img src="/images/logo.svg" alt="House of Mysteries logo: a veiled woman with closed eyes, ringed by stars" width={720} height={713} />
          </div>
        </div>
      </section>

      <section className="strip-band" aria-label="Readings">
        <ServiceStrip />
      </section>

      <section className="split wrap">
        <div className="arch">
          <img src="/images/arch-sky.webp" alt="" loading="lazy" width={978} height={1158} />
        </div>
        <div>
          <h2>
            More than just astrology. <em>It’s a roadmap to you.</em>
          </h2>
          <Rule />
          <p>
            At House of Mysteries, we decode your birth chart, explore your placements and help you align with your
            highest self, through the language of the stars.
          </p>
          <Link href="/about/" className="text-link">
            About Us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="wrap">
        <Kundli />
      </section>

      <section className="wrap from-blog">
        <h2>
          From the <em>blog</em>
        </h2>
        <PostList as="h3" />
      </section>

      <section className="wrap">
        <div className="panel">
          <div>
            <h2>Book Your Consultation</h2>
            <p>Let’s explore what the stars have in store for you.</p>
            <BookButton />
          </div>
          <ContactLinks />
        </div>
      </section>
    </>
  );
}
