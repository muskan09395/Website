import Link from 'next/link';
import Icon from '@/components/Icon';
import { BookButton, Rule } from '@/components/ui';
import { breadcrumbs, business, JsonLd, pageMeta, person, serviceList } from '@/components/seo';
import { services } from '@/components/site';

export const metadata = pageMeta({
  path: '/services/',
  title: 'Birth Chart, Career & Love Astrology Readings | House of Mysteries',
  description:
    'Choose a Vedic astrology reading with Muskan Gupta: birth chart (kundli), career guidance, love and relationships, or a personalised horoscope.',
});

export default function Services() {
  return (
    <>
      <JsonLd data={{ '@graph': [business, person, ...serviceList, breadcrumbs(['Services', '/services/'])] }} />
      <section className="page-head wrap">
        <h1>
          Four ways to <em>read your sky</em>
        </h1>
        <Rule />
        <p>Every Vedic astrology reading begins with your birth chart, or kundli. Choose the question you’re carrying.</p>
      </section>

      <section className="wrap readings">
        {services.map((s) => (
          <article key={s.id} id={s.id}>
            <Icon name={s.icon} size={84} />
            <div>
              <h2>{s.name}</h2>
              <p>{s.text}</p>
              <Link className="text-link" href={`/book/?for=${s.id}`}>
                Book this reading <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul aria-label="Questions people bring">
              {s.asks.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="closing wrap">
        <h2>What to have ready</h2>
        <p>
          Your date, time and place of birth. The time matters most, as it sets the houses of your chart, so check your
          birth certificate if you can. If you don’t know it, mention that when you book.
        </p>
        <BookButton outline />
      </section>
    </>
  );
}
