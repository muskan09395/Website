/** Lit part of a disc of radius r at phase p (0 new, .5 full), as seen from the northern hemisphere. */
export function litPath(p: number, r: number) {
  const waxing = p < 0.5;
  const k = Math.cos(2 * Math.PI * p);
  const rx = Math.abs(k * r).toFixed(2);
  const limb = waxing ? 1 : 0;
  const inner = k > 0 ? 1 - limb : limb;
  return `M0 ${-r}A${r} ${r} 0 0 ${limb} 0 ${r}A${rx} ${r} 0 0 ${inner} 0 ${-r}Z`;
}
