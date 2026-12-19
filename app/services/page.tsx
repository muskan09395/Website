import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { BookButton, Rule } from '@/components/ui';
import { services } from '@/components/site';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Birth chart readings, career guidance, love and relationships, and personalised horoscopes with Muskan Gupta.',
};

export default function Services() {
  return (
    <>
      <section className="page-head wrap">
        <h1>
          Four ways to <em>read your sky</em>
        </h1>
        <Rule />
        <p>Every reading begins with your birth chart. Choose the question you’re carrying.</p>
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
