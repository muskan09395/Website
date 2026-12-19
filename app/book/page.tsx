import BookingForm from '@/components/BookingForm';
import { breadcrumbs, JsonLd, pageMeta } from '@/components/seo';
import { ContactLinks, Rule } from '@/components/ui';

export const metadata = pageMeta({
  path: '/book/',
  title: 'Book a Vedic Astrology Consultation | House of Mysteries',
  description:
    'Book a Vedic astrology consultation with Muskan Gupta. Share your date, time and place of birth on WhatsApp or by email to arrange your reading.',
});

export default function Book() {
  return (
    <section className="book wrap">
      <JsonLd data={breadcrumbs(['Book', '/book/'])} />
      <div>
        <h1>
          Book your <em>consultation</em>
        </h1>
        <Rule />
        <p>Share your birth details and what’s on your mind. Muskan will reply to arrange your reading.</p>
        <p>Prefer to talk first? Reach out directly.</p>
        <ContactLinks />
      </div>
      <BookingForm />
    </section>
  );
}
