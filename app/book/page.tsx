import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { ContactLinks, Rule } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Book Your Consultation',
  description: 'Send Muskan your birth details on WhatsApp or by email to book a Vedic astrology consultation.',
};

export default function Book() {
  return (
    <section className="book wrap">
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
