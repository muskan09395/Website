'use client';

import { useEffect, useRef, useState } from 'react';
import { moveInGrid, useDismiss } from './shared';

export type Time = { h?: number; m?: number; p?: 'AM' | 'PM' };

const two = (n: number) => String(n).padStart(2, '0');
export const timeDone = (t: Time) => t.h !== undefined && t.m !== undefined && t.p !== undefined;
export const timeText = (t: Time) => `${t.h ?? '--'}:${t.m === undefined ? '--' : two(t.m)} ${t.p ?? '--'}`;

const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES = Array.from({ length: 60 }, (_, i) => i);

type Props = { id: string; value: Time; onChange: (t: Time) => void; disabled?: boolean; error?: string };

export default function TimePicker({ id, value, onChange, disabled, error }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useDismiss(box, open, () => setOpen(false));
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const pop = box.current!.querySelector('.popover')!;
    pop.scrollIntoView({ block: 'nearest' });
    pop.querySelectorAll<HTMLElement>('.time-col').forEach((col) => {
      const on = col.querySelector<HTMLElement>('.on');
      if (on) col.scrollTop = on.offsetTop - col.clientHeight / 2 + on.clientHeight / 2;
    });
    pop.querySelector<HTMLElement>('[data-cell][tabindex="0"]')?.focus({ preventScroll: true });
  }, [open]);

  const column = <T extends string | number>(name: string, items: T[], on: T | undefined, label: (v: T) => string, set: (v: T) => Time) => (
    <div className="time-col" role="group" aria-label={name} onKeyDown={(e) => moveInGrid(e, 1)}>
      {items.map((v, i) => (
        <button
          key={v}
          type="button"
          data-cell
          tabIndex={(on === undefined ? i === 0 : v === on) ? 0 : -1}
          className={v === on ? 'on' : undefined}
          aria-pressed={v === on}
          onClick={() => onChange(set(v))}
        >
          {label(v)}
        </button>
      ))}
    </div>
  );

  const empty = value.h === undefined && value.m === undefined && value.p === undefined;
  return (
    <div
      className="picker"
      ref={box}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) close();
      }}
    >
      <button
        ref={trigger}
        type="button"
        id={id}
        className={empty ? 'control empty' : 'control'}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${id}-label ${id}`}
        aria-describedby={error ? `${id}-error` : undefined}
        data-invalid={!!error}
        onClick={() => setOpen(!open)}
      >
        {empty ? 'Select time' : timeText(value)}
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <circle cx="11" cy="11" r="9" />
          <path d="M11 5.5V11l3.5 2.5" />
        </svg>
      </button>
      {open && (
        <div className="popover time" role="dialog" aria-label="Choose time of birth">
          <div className="time-cols">
            {column('Hour', HOURS, value.h, String, (h) => ({ ...value, h }))}
            {column('Minute', MINUTES, value.m, two, (m) => ({ ...value, m }))}
            {column('AM or PM', ['AM', 'PM'] as ('AM' | 'PM')[], value.p, String, (p) => ({ ...value, p }))}
          </div>
          <button type="button" className="time-done" disabled={!timeDone(value)} onClick={close}>
            {timeDone(value) ? `Set ${timeText(value)}` : 'Pick hour, minute and AM/PM'}
          </button>
        </div>
      )}
    </div>
  );
}
