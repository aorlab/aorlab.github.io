// Shared giant-kelp stalk geometry. The hero's KelpScene draws these stalks, and the
// What's at stake scene continues the same stalks below the hero so they line up across the seam.

export function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
// Blend two colours: leaves glow lime-gold near the light, deepen to teal below.
export function mix(a: string, b: string, t: number) {
  const [x, y] = [hex(a), hex(b)];
  t = Math.min(1, Math.max(0, t));
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
// Coordinates are rounded (to `dp` decimal places), which keeps the inline SVG, most of the page's
// bytes, much smaller. 1 place is below a screen pixel for the kelp-forest scenes; the edge kelp
// is drawn larger and uses 3 so it renders pixel-identically.
export function leaf(L: number, Wd: number, dp = 1) {
  const r = (n: number) => +n.toFixed(dp);
  return `M0 0 C ${r(L * 0.25)} ${r(-Wd)}, ${r(L * 0.7)} ${r(-Wd * 0.9)}, ${r(L)} 0 C ${r(L * 0.7)} ${r(Wd * 0.55)}, ${r(L * 0.3)} ${r(Wd * 0.6)}, 0 0Z`;
}

export interface Layer {
  stalks: number[];
  scale: number;
  colours: string[];
  top: string;
  bottom: string;
  highlight: string;
  stem: string;
  opacity: number;
  blur?: number;
  density: number;
}

export const layers: Layer[] = [
  // far: misty silhouettes in the distance
  {
    stalks: [300, 470, 640, 960, 1120, 1290],
    scale: 0.55,
    colours: ['#3c9c8c', '#45a593', '#4aa98f'],
    top: '#5fa592',
    bottom: '#16505a',
    highlight: '#4f9a86',
    stem: '#2f8579',
    opacity: 0.5,
    blur: 3,
    density: 26,
  },
  // middle: sunlit green columns
  {
    stalks: [520, 820, 1050],
    scale: 0.8,
    colours: ['#5ea845', '#6db24a', '#7fbb4d'],
    top: '#9cc45a',
    bottom: '#123f3c',
    highlight: '#8fb653',
    stem: '#3f7f34',
    opacity: 0.62,
    blur: 1,
    density: 34,
  },
  // near fronds framing the sides are drawn by EdgeKelp, which runs into the next section
];

export const stalkX = (x0: number, si: number, sway: number, scale: number, t: number) =>
  x0 + Math.sin(t * Math.PI * 1.3 + si) * sway * scale;
export const stalkY = (H: number, t: number) => H + 40 - t * (H + 140);

// Builds the kelp layers for a scene of height H, drawing from r in a fixed order.
export function buildKelp(H: number, flora: 'kelp' | 'mixed', r: () => number) {
  const between = (a: number, b: number) => a + r() * (b - a);
  const pick = <T,>(arr: T[]) => arr[Math.floor(r() * arr.length)];
  const activeLayers = flora === 'mixed' ? [layers[0], { ...layers[1], stalks: [820] }] : layers;
  return activeLayers.map((layer, li) => {
    const stalks = layer.stalks.map((x0, si) => {
      const sway = between(25, 60) * (r() > 0.5 ? 1 : -1);
      // stalk as a gentle S-curve from the sea floor to above the surface
      const pts = Array.from({ length: layer.density + 1 }, (_, i) => {
        const t = i / layer.density;
        return { x: stalkX(x0, si, sway, layer.scale, t), y: stalkY(H, t) };
      });
      const stem = 'M' + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L');
      const leaves = pts.slice(1).flatMap((p, i) => {
        const side = i % 2 ? 1 : -1;
        const L = between(70, 150) * layer.scale;
        const Wd = between(14, 26) * layer.scale;
        const angle = side > 0 ? between(-70, -20) : between(-160, -110);
        const t = (i + 1) / layer.density;
        const fill = mix(mix(layer.bottom, layer.top, t * t * 1.3 + between(-0.12, 0.12)), pick(layer.colours), 0.08);
        const extra = r() > 0.55;
        return [
          { d: leaf(L, Wd), x: p.x, y: p.y, a: angle, fill, hl: false },
          { d: leaf(L * 0.7, Wd * 0.35), x: p.x, y: p.y, a: angle - side * 4, fill: layer.highlight, hl: true },
          ...(extra
            ? [{ d: leaf(L * 0.8, Wd * 0.9), x: p.x, y: p.y + 10, a: angle + side * between(15, 35), fill: mix(fill, layer.bottom, 0.25), hl: false }]
            : []),
        ];
      });
      return { stem, leaves, x0, si, sway, dur: between(9, 14), delay: -between(0, 10), sw: 5 * layer.scale };
    });
    return { ...layer, stalks, id: li };
  });
}
