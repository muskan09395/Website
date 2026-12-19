import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react';

/** Closes a popover on outside click, or when focus moves elsewhere. */
export function useDismiss(box: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) latest.current();
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('focusin', away);
    };
  }, [open, box]);
}

/** Arrow keys, Home and End across a grid of [data-cell] buttons. */
export function moveInGrid(e: KeyboardEvent<HTMLElement>, cols: number) {
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
  if (step === undefined && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  const cells = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[data-cell]:not(:disabled)')];
  const at = cells.indexOf(document.activeElement as HTMLButtonElement);
  const to = e.key === 'Home' ? 0 : e.key === 'End' ? cells.length - 1 : at + step!;
  cells[to]?.focus();
}
