import { litPath } from './moon';

/** Cover art for the panchang article: the 30 lunar days of a month, new moon at the top. */
export default function TithiWheel() {
  return (
    <svg className="tithi" viewBox="-200 -200 400 400" aria-hidden="true">
      <circle r="196" />
      <circle r="140" />
      <circle r="84" />
      {Array.from({ length: 30 }, (_, i) => {
        const a = (i / 30) * 2 * Math.PI - Math.PI / 2;
        const at = (r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
        return (
          <g key={i}>
            <path d={`M${at(i % 5 ? 132 : 122)}L${at(140)}`} />
            <g transform={`translate(${at(168)})`}>
              <circle r="12" />
              {i > 0 && <path className="lit" d={litPath(i / 30, 12)} />}
            </g>
          </g>
        );
      })}
      <path className="lit" d="M18-58A60 60 0 1 0 52 34 50 50 0 1 1 18-58Z" />
    </svg>
  );
}
