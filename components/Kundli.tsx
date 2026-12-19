'use client';

import { useState } from 'react';

// North Indian chart: house 1 is the top diamond, then counter-clockwise.
const houses = [
  { pts: '200,0 300,100 200,200 100,100', c: [200, 100], name: 'Tanu', theme: 'The self', text: 'Your body, your temperament, and the way you meet the world.' },
  { pts: '0,0 200,0 100,100', c: [100, 38], name: 'Dhana', theme: 'What you hold', text: 'Wealth, family, speech, and the things you value.' },
  { pts: '0,0 100,100 0,200', c: [36, 100], name: 'Sahaja', theme: 'Courage', text: 'Siblings, effort, communication, and the nerve to begin.' },
  { pts: '0,200 100,100 200,200 100,300', c: [100, 200], name: 'Sukha', theme: 'Home', text: 'Your mother, your roots, and your inner peace.' },
  { pts: '0,200 100,300 0,400', c: [36, 300], name: 'Putra', theme: 'Creation', text: 'Children, romance, learning, and what you make.' },
  { pts: '0,400 100,300 200,400', c: [100, 362], name: 'Ari', theme: 'Obstacles', text: 'Health, rivals, debts, and the discipline of daily work.' },
  { pts: '200,400 100,300 200,200 300,300', c: [200, 300], name: 'Kalatra', theme: 'Partnership', text: 'Marriage, business partners, and the people who mirror you.' },
  { pts: '200,400 300,300 400,400', c: [300, 362], name: 'Randhra', theme: 'The house of mysteries', text: 'Transformation, hidden things, and the knowledge found beneath the surface.' },
  { pts: '400,400 300,300 400,200', c: [364, 300], name: 'Dharma', theme: 'Fortune', text: 'Faith, teachers, long journeys, and your higher path.' },
  { pts: '400,200 300,300 200,200 300,100', c: [300, 200], name: 'Karma', theme: 'Your work', text: 'Career, reputation, and the mark you leave.' },
  { pts: '400,200 300,100 400,0', c: [364, 100], name: 'Labha', theme: 'Gains', text: 'Income, friendships, and the hopes that come true.' },
  { pts: '400,0 300,100 200,0', c: [300, 38], name: 'Vyaya', theme: 'Release', text: 'Sleep, solitude, distant lands, and letting go.' },
];

export default function Kundli() {
  const [active, setActive] = useState(7);
  const h = houses[active];
  return (
    <div className="kundli">
      <svg viewBox="-4 -4 408 408" role="group" aria-label="The twelve houses of a Vedic birth chart">
        {houses.map((x, i) => (
          <g
            key={x.name}
            role="button"
            tabIndex={0}
            aria-pressed={i === active}
            aria-label={`House ${i + 1}, ${x.name}: ${x.theme}`}
            className={i === active ? 'house on' : 'house'}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
          >
            <polygon points={x.pts} />
            <text x={x.c[0]} y={x.c[1]} textAnchor="middle" dominantBaseline="central">
              {i + 1}
            </text>
          </g>
        ))}
        <rect x="-3" y="-3" width="406" height="406" className="kundli-frame" />
      </svg>
      <div className="kundli-text">
        <h2>
          Twelve houses. <em>One of you.</em>
        </h2>
        <p>
          A Vedic birth chart divides your life into twelve houses. Choose one to see what it holds.
        </p>
        <div className="house-card" aria-live="polite">
          <p className="house-name">
            House {active + 1}, {h.name}
          </p>
          <p className="house-theme">{h.theme}</p>
          <p>{h.text}</p>
        </div>
      </div>
    </div>
  );
}
