import { breadcrumbs, business, JsonLd, pageMeta, person } from '@/components/seo';
import { BookButton, Rule, ServiceStrip } from '@/components/ui';

export const metadata = pageMeta({
  path: '/about/',
  title: 'About Muskan Gupta, Vedic Astrologer | House of Mysteries',
  description:
    'Meet Muskan Gupta, the Vedic astrologer behind House of Mysteries. She reads birth charts to help you understand your strengths, challenges and path.',
});

export default function About() {
  return (
    <>
      <JsonLd data={{ '@graph': [person, business, breadcrumbs(['About', '/about/'])] }} />
      <section className="about wrap">
        <div className="portrait">
          <svg className="crest" viewBox="-120 -70 240 110" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="1">
              {Array.from({ length: 25 }, (_, i) => {
                const a = Math.PI + (Math.PI * (i + 0.5)) / 25;
                const r = i % 2 ? 58 : 68;
                const p = (n: number) => `${(Math.cos(a) * n).toFixed(1)} ${(Math.sin(a) * n).toFixed(1)}`;
                return <path key={i} d={`M${p(36)}L${p(r)}`} />;
              })}
            </g>
            <circle r="30" fill="#050302" stroke="currentColor" />
            <path d="M6-19A20 20 0 1 0 18 10 16 16 0 1 1 6-19Z" fill="currentColor" />
          </svg>
          <div className="arch">
            <img src="/images/muskan.webp" alt="Muskan Gupta, Vedic astrologer and founder of House of Mysteries" fetchPriority="high" width={620} height={926} />
          </div>
        </div>
        <div>
          <h1>
            Hi, I’m <em>Muskan</em>
          </h1>
          <p className="caps">Vedic Astrologer • Practitioner</p>
          <Rule />
          <p>
            I’m a Vedic astrologer, here to help you decode the cosmic blueprint of your life. Through the ancient wisdom
            of astrology, I read birth charts to uncover your strengths, understand your challenges, and align you with
            your highest path.
          </p>
          <p>
            For me, astrology is not just about predictions. It’s about self-awareness, clarity and finding balance in
            the journey of life.
          </p>
        </div>
      </section>

      <section className="tagline wrap">
        <p>
          <em>Your stars. Your story. Your mysteries.</em>
        </p>
        <Rule />
      </section>

      <section className="strip-band" aria-label="Readings">
        <ServiceStrip />
      </section>

      <section className="closing wrap">
        <h2>Let’s explore your chart</h2>
        <BookButton outline />
      </section>
    </>
  );
}
