// Fixed star field behind every page. Seeded, so server and client agree.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

export default function Sky() {
  const r = seeded(1207);
  const dust = Array.from({ length: 150 }, () => ({
    x: (r() * 100).toFixed(2),
    y: (r() * 100).toFixed(2),
    s: (0.4 + r() * 0.8).toFixed(2),
    o: (0.15 + r() * 0.5).toFixed(2),
  }));
  const bright = Array.from({ length: 9 }, (_, i) => ({
    // kept to the page edges so they never cross text
    left: `${((i % 2 ? 95.5 : 0) + r() * 2.5).toFixed(2)}%`,
    top: `${(r() * 92 + 4).toFixed(2)}%`,
    animationDelay: `${(r() * -9).toFixed(2)}s`,
    scale: (0.5 + r() * 0.7).toFixed(2),
  }));
  return (
    <div className="sky" aria-hidden="true">
      <svg width="100%" height="100%">
        {dust.map((d, i) => (
          <circle key={i} cx={`${d.x}%`} cy={`${d.y}%`} r={d.s} opacity={d.o} fill="#f1dfc4" />
        ))}
      </svg>
      {bright.map((b, i) => (
        <svg key={i} className="glint" style={b} width="28" height="28" viewBox="-14 -14 28 28">
          <path d="M0-14 1-1 14 0 1 1 0 14-1 1-14 0-1-1Z" fill="#f3d6a6" />
        </svg>
      ))}
    </div>
  );
}
