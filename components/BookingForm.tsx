'use client';

import { useEffect, useRef, useState } from 'react';
import DatePicker, { parseDate } from './form/DatePicker';
import Select from './form/Select';
import TimePicker, { timeDone, timeText, type Time } from './form/TimePicker';
import { contact, services } from './site';

type Errors = Partial<Record<'name' | 'dob' | 'time' | 'place', string>>;

export default function BookingForm() {
  const form = useRef<HTMLFormElement>(null);
  const [focus, setFocus] = useState(services[0].id);
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [time, setTime] = useState<Time>({});
  const [unknownTime, setUnknownTime] = useState(false);
  const [place, setPlace] = useState('');
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);

  // /book/?for=career preselects that reading
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('for');
    if (services.some((s) => s.id === wanted)) setFocus(wanted!);
  }, []);

  function check(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Please enter your name.';
    if (!dob) e.dob = 'Please add your date of birth.';
    else if (!parseDate(dob)) e.dob = 'Enter a real date as dd/mm/yyyy.';
    if (!unknownTime && !timeDone(time)) e.time = 'Choose a time, or tick the box below.';
    if (!place.trim()) e.place = 'Please enter your place of birth.';
    return e;
  }
  const errors = tried ? check() : {};

  function send(via: 'whatsapp' | 'email') {
    setTried(true);
    const first = Object.keys(check())[0];
    if (first) {
      form.current!.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    const message = [
      "Hi Muskan, I'd like to book a consultation.",
      '',
      `Name: ${name.trim()}`,
      `Reading: ${services.find((s) => s.id === focus)!.name}`,
      `Date of birth (dd/mm/yyyy): ${dob}`,
      `Time of birth: ${unknownTime ? "I don't know" : timeText(time)}`,
      `Place of birth: ${place.trim()}`,
      ...(note.trim() ? ['', note.trim()] : []),
    ].join('\n');
    const text = encodeURIComponent(message);
    if (via === 'whatsapp') {
      window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, '_blank', 'noopener');
    } else {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Consultation request')}&body=${text.replace(/%0A/g, '%0D%0A')}`;
    }
  }

  const error = (key: keyof Errors) =>
    errors[key] && (
      <p className="field-error" id={`${key}-error`}>
        {errors[key]}
      </p>
    );

  return (
    <form
      ref={form}
      className="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send('whatsapp');
      }}
    >
      <div className="field wide">
        <label htmlFor="name">Your name</label>
        <input id="name" className="control" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name && 'name-error'} />
        {error('name')}
      </div>
      <div className="field wide">
        <label id="focus-label" htmlFor="focus">
          What would you like to explore?
        </label>
        <Select id="focus" value={focus} onChange={setFocus} options={services.map((s) => ({ value: s.id, label: s.name }))} />
      </div>
      <div className="field">
        <label htmlFor="dob">Date of birth</label>
        <DatePicker id="dob" value={dob} onChange={setDob} error={errors.dob} />
        {error('dob')}
      </div>
      <div className="field field-time">
        <label id="time-label" htmlFor="time">
          Time of birth
        </label>
        <TimePicker id="time" value={time} onChange={setTime} disabled={unknownTime} error={errors.time} />
        {error('time')}
      </div>
      <label className="check wide">
        <input type="checkbox" checked={unknownTime} onChange={(e) => setUnknownTime(e.target.checked)} />
        I don’t know my time of birth
      </label>
      <div className="field wide">
        <label htmlFor="place">Place of birth</label>
        <input id="place" className="control" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="City, country" aria-required="true" aria-invalid={!!errors.place} aria-describedby={errors.place && 'place-error'} />
        {error('place')}
      </div>
      <div className="field wide">
        <label htmlFor="note">Anything you’d like Muskan to know? (optional)</label>
        <textarea id="note" className="control" value={note} onChange={(e) => setNote(e.target.value)} rows={4} maxLength={800} />
      </div>
      <div className="form-actions wide">
        <button type="submit" className="btn">
          Send on WhatsApp <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="text-link" onClick={() => send('email')}>
          Send by email instead
        </button>
      </div>
      <p className="form-note wide">
        This opens WhatsApp or your email app with the message written for you. You can check it before you send. This
        website doesn’t store your details.
      </p>
    </form>
  );
}
