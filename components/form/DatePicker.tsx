'use client';

import { useEffect, useRef, useState } from 'react';
import { moveInGrid, useDismiss } from './shared';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MIN_YEAR = 1900;
const PAGE = 16; // years shown at once

/** Reads dd/mm/yyyy. Returns null unless it is a real date from 1900 up to today. */
export function parseDate(text: string): Date | null {
  const m = /^(\d\d)\/(\d\d)\/(\d{4})$/.exec(text);
  if (!m) return null;
  const date = new Date(+m[3], +m[2] - 1, +m[1]);
  const real = date.getDate() === +m[1] && date.getMonth() === +m[2] - 1 && date.getFullYear() === +m[3];
  return real && date.getFullYear() >= MIN_YEAR && date <= new Date() ? date : null;
}

const two = (n: number) => String(n).padStart(2, '0');

/** Adds the slashes while someone types. */
function tidy(raw: string) {
  const d = raw.replace(/\b(\d)\//g, '0$1/').replace(/\D/g, '').slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/');
}

type Props = { id: string; value: string; onChange: (v: string) => void; error?: string };

export default function DatePicker({ id, value, onChange, error }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const wantFocus = useRef(false);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'year' | 'month' | 'day'>('year');
  const [pageStart, setPageStart] = useState(1988);
  const [year, setYear] = useState(1996);
  const [month, setMonth] = useState(0);
  const [touch, setTouch] = useState(false);
  useEffect(() => setTouch(window.matchMedia('(pointer: coarse)').matches), []);
  useDismiss(box, open, () => setOpen(false));

  const chosen = parseDate(value);
  const now = new Date();
  const thisYear = now.getFullYear();

  function showDate(d: Date) {
    setYear(d.getFullYear());
    setMonth(d.getMonth());
    setPageStart(1988 + Math.floor((d.getFullYear() - 1988) / PAGE) * PAGE);
    setView('day');
  }
  function show(focusInside: boolean) {
    if (chosen) showDate(chosen);
    else setView('year');
    wantFocus.current = focusInside;
    setOpen(true);
  }
  function go(next: typeof view) {
    wantFocus.current = true;
    setView(next);
  }
  function close() {
    setOpen(false);
    input.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    box.current?.querySelector('.popover')?.scrollIntoView({ block: 'nearest' });
    if (wantFocus.current) grid.current?.querySelector<HTMLElement>('[data-cell][tabindex="0"]')?.focus({ preventScroll: true });
    wantFocus.current = false;
  }, [open, view]);

  // Build the cells for whichever view is showing
  let cells: { key: number; label: string; name?: string; on: boolean; off: boolean; pick: () => void }[];
  let blanks = 0;
  let title: string;
  if (view === 'year') {
    title = `${Math.max(MIN_YEAR, pageStart)} – ${Math.min(thisYear, pageStart + PAGE - 1)}`;
    cells = Array.from({ length: PAGE }, (_, i) => pageStart + i).map((y) => ({
      key: y,
      label: String(y),
      on: chosen?.getFullYear() === y,
      off: y < MIN_YEAR || y > thisYear,
      pick: () => {
        setYear(y);
        go('month');
      },
    }));
  } else if (view === 'month') {
    title = String(year);
    cells = MONTHS.map((name, m) => ({
      key: m,
      label: name.slice(0, 3),
      name: `${name} ${year}`,
      on: chosen?.getFullYear() === year && chosen.getMonth() === m,
      off: new Date(year, m, 1) > now,
      pick: () => {
        setMonth(m);
        go('day');
      },
    }));
  } else {
    title = `${MONTHS[month]} ${year}`;
    blanks = new Date(year, month, 1).getDay();
    cells = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, i) => i + 1).map((d) => ({
      key: d,
      label: String(d),
      name: `${d} ${MONTHS[month]} ${year}`,
      on: chosen?.getTime() === new Date(year, month, d).getTime(),
      off: new Date(year, month, d) > now,
      pick: () => {
        onChange(`${two(d)}/${two(month + 1)}/${year}`);
        close();
      },
    }));
  }
  const tabStop = (cells.find((c) => c.on && !c.off) ?? cells.find((c) => !c.off))?.key;

  function page(dir: 1 | -1) {
    if (view === 'year') setPageStart(pageStart + dir * PAGE);
    else if (view === 'month') setYear(year + dir);
    else {
      const d = new Date(year, month + dir, 1);
      setYear(d.getFullYear());
      setMonth(d.getMonth());
    }
  }
  const atStart = view === 'year' ? pageStart <= MIN_YEAR : view === 'month' ? year <= MIN_YEAR : year <= MIN_YEAR && month === 0;
  const atEnd =
    view === 'year' ? pageStart + PAGE > thisYear : view === 'month' ? year >= thisYear : new Date(year, month + 1, 1) > now;
  const unit = view === 'year' ? 'years' : view;

  return (
    <div
      className="picker"
      ref={box}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) close();
      }}
    >
      <input
        ref={input}
        id={id}
        className="control has-icon"
        value={value}
        placeholder="dd/mm/yyyy"
        autoComplete="bday"
        inputMode={touch ? 'none' : 'numeric'} // on phones the calendar opens instead of the keyboard
        aria-required="true"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => !open && show(false)}
        onChange={(e) => {
          const text = tidy(e.target.value);
          onChange(text);
          const d = parseDate(text);
          if (d) showDate(d);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            show(true);
          }
        }}
      />
      <button type="button" className="control-icon" aria-label="Choose date of birth" aria-expanded={open} onClick={() => (open ? close() : show(true))}>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <rect x="2" y="4" width="18" height="16" rx="2.5" />
          <path d="M2 9h18M7 1.5v4.5M15 1.5v4.5" />
        </svg>
      </button>
      {open && (
        <div className="popover calendar" role="dialog" aria-label="Choose date of birth">
          <div className="cal-head">
            <button type="button" aria-label={`Previous ${unit}`} disabled={atStart} onClick={() => page(-1)}>
              <svg width="9" height="14" viewBox="0 0 9 14" aria-hidden="true">
                <path d="M8 1L2 7l6 6" />
              </svg>
            </button>
            {view === 'year' ? (
              <span aria-live="polite">{title}</span>
            ) : (
              <button type="button" className="cal-title" aria-label={`${title}. Change ${view === 'day' ? 'month' : 'year'}`} onClick={() => go(view === 'day' ? 'month' : 'year')}>
                {title}
              </button>
            )}
            <button type="button" aria-label={`Next ${unit}`} disabled={atEnd} onClick={() => page(1)}>
              <svg width="9" height="14" viewBox="0 0 9 14" aria-hidden="true">
                <path d="M1 1l6 6-6 6" />
              </svg>
            </button>
          </div>
          {view === 'day' && (
            <div className="cal-week" aria-hidden="true">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          )}
          <div ref={grid} className={`cal-grid ${view}`} onKeyDown={(e) => moveInGrid(e, view === 'year' ? 4 : view === 'month' ? 3 : 7)}>
            {cells.map((c, i) => (
              <button
                key={`${view}-${c.key}`}
                type="button"
                data-cell
                tabIndex={c.key === tabStop ? 0 : -1}
                className={c.on ? 'on' : undefined}
                style={i === 0 && blanks ? { gridColumnStart: blanks + 1 } : undefined}
                aria-label={c.name}
                aria-pressed={c.on}
                disabled={c.off}
                onClick={c.pick}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
