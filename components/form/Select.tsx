'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useDismiss } from './shared';

type Option = { value: string; label: string };

export default function Select({ id, value, options, onChange }: { id: string; value: string; options: Option[]; onChange: (v: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  const [active, setActive] = useState(selected);
  useDismiss(box, open, () => setOpen(false));
  useEffect(() => {
    if (open) box.current?.querySelector('.popover')?.scrollIntoView({ block: 'nearest' });
  }, [open]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && open) return setOpen(false);
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    if (!open) return show();
    if (e.key === 'Enter' || e.key === ' ') return pick(active);
    const last = options.length - 1;
    setActive(
      e.key === 'Home' ? 0 : e.key === 'End' ? last : Math.min(last, Math.max(0, active + (e.key === 'ArrowDown' ? 1 : -1))),
    );
  }

  return (
    <div className="picker" ref={box}>
      <button
        type="button"
        id={id}
        className="control"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        {options[selected].label}
        <svg className="chevron" width="14" height="9" viewBox="0 0 14 9" aria-hidden="true">
          <path d="M1 1l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul className="popover options" id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === selected}
              className={i === active ? 'active' : undefined}
              onPointerMove={() => setActive(i)}
              onClick={() => pick(i)}
            >
              {o.label}
              {i === selected && (
                <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                  <path d="M1 6l5 5L15 1" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
