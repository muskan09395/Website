'use client';

import { useEffect, useState } from 'react';

const SYNODIC = 29.530588853;
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

/** Days since the last new moon, using the mean lunar month (good to about half a day). */
function moonAge(now: number) {
  const days = (now - NEW_MOON) / 86400000;
  return ((days % SYNODIC) + SYNODIC) % SYNODIC;
}

function phaseName(age: number) {
  const q = SYNODIC / 4;
  if (age < 1 || age > SYNODIC - 1) return 'New moon';
  if (Math.abs(age - q) < 1) return 'First quarter moon';
  if (Math.abs(age - 2 * q) < 1) return 'Full moon';
  if (Math.abs(age - 3 * q) < 1) return 'Last quarter moon';
  if (age < q) return 'Waxing crescent moon';
  if (age < 2 * q) return 'Waxing gibbous moon';
  if (age < 3 * q) return 'Waning gibbous moon';
  return 'Waning crescent moon';
}

/** Lit part of a disc of radius r at phase p (0 new, .5 full), as seen from the northern hemisphere. */
function litPath(p: number, r: number) {
  const waxing = p < 0.5;
  const k = Math.cos(2 * Math.PI * p);
  const rx = Math.abs(k * r).toFixed(2);
  const limb = waxing ? 1 : 0;
  const inner = k > 0 ? 1 - limb : limb;
  return `M0 ${-r}A${r} ${r} 0 0 ${limb} 0 ${r}A${rx} ${r} 0 0 ${inner} 0 ${-r}Z`;
}

function Moon({ p, r }: { p: number; r: number }) {
  const s = r * 2 + 2;
  return (
    <svg width={s} height={s} viewBox={`${-s / 2} ${-s / 2} ${s} ${s}`}>
      <circle r={r} fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
      <path d={litPath(p, r)} fill="currentColor" />
    </svg>
  );
}

export default function MoonPhases() {
  const [age, setAge] = useState<number | null>(null);
  useEffect(() => setAge(moonAge(Date.now())), []);
  return (
    <div className="phases">
      <div className="phases-row" aria-hidden="true">
        <Moon p={0.1} r={12} />
        <Moon p={0.2} r={17} />
        <Moon p={age === null ? 0.5 : age / SYNODIC} r={27} />
        <Moon p={0.8} r={17} />
        <Moon p={0.9} r={12} />
      </div>
      <p className="phases-now">{age === null ? '\u00a0' : `Tonight: ${phaseName(age).toLowerCase()}`}</p>
    </div>
  );
}
