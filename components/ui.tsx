import Link from 'next/link';
import Icon from './Icon';
import { contact, services } from './site';

export function Rule() {
  return (
    <div className="rule" aria-hidden="true">
      <svg width="30" height="30" viewBox="-15 -15 30 30">
        <path d="M0-15 1.8-4.3 6-6 4.3-1.8 15 0 4.3 1.8 6 6 1.8 4.3 0 15-1.8 4.3-6 6-4.3 1.8-15 0-4.3-1.8-6-6-1.8-4.3Z" fill="currentColor" />
      </svg>
    </div>
  );
}

export function BookButton({ outline = false, children = 'Book Your Consultation' }: { outline?: boolean; children?: string }) {
  return (
    <Link href="/book/" className={outline ? 'btn btn-outline' : 'btn'}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

export function ServiceStrip() {
  return (
    <ul className="strip">
      {services.map((s) => (
        <li key={s.id}>
          <Link href={`/services/#${s.id}`}>
            <Icon name={s.icon} size={54} />
            <span>
              {s.short[0]} <br />
              {s.short[1]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ContactLinks() {
  return (
    <ul className="contact-links">
      <li>
        <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={40} />
          <span className="sr">WhatsApp: </span>
          {contact.phone}
        </a>
      </li>
      <li>
        <a href={`mailto:${contact.email}`}>
          <Icon name="mail" size={40} />
          <span className="sr">Email: </span>
          {contact.email}
        </a>
      </li>
      <li>
        <a href={`https://www.instagram.com/${contact.instagram}/`} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" size={40} />
          <span className="sr">Instagram: </span>@{contact.instagram}
        </a>
      </li>
    </ul>
  );
}
