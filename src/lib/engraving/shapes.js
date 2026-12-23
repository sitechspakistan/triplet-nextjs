// Shapes for the line drawings on /brand-partner. Every shape is a list of
// strokes, every stroke a list of [x, y] points along its centre line, with y
// pointing up. draw.js turns each stroke into a band of fine lines.

export const POINTS = 96;

export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (t) => Math.min(1, Math.max(0, t));
export const ease = (t) => t * t * (3 - 2 * t);

/** Part of a circle, from one angle to another (degrees). */
const arc = (x, y, r, from, to) =>
  Array.from({ length: 97 }, (_, i) => {
    const angle = (mix(from, to, i / 96) * Math.PI) / 180;
    return [x + r * Math.cos(angle), y + r * Math.sin(angle)];
  });

/** Upper (1) or lower (-1) eyelid. */
const lid = (side) => {
  const height = 0.8;
  const half = 1.25;
  const r = (half * half + height * height) / (2 * height);
  const angle = (Math.asin(half / r) * 180) / Math.PI;
  return arc(0, side * (height - r), r, side * (90 + angle), side * (90 - angle));
};

/** Spaces the points evenly, so any stroke can turn into any other. */
function even(points) {
  const along = [0];
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]];
    along.push(along[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  let k = 1;
  return Array.from({ length: POINTS }, (_, i) => {
    const target = (along.at(-1) * i) / (POINTS - 1);
    while (k < points.length - 1 && along[k] < target) k++;
    const t = (target - along[k - 1]) / (along[k] - along[k - 1] || 1);
    return [mix(points[k - 1][0], points[k][0], t), mix(points[k - 1][1], points[k][1], t)];
  });
}

/** One symbol per service: logo, eye, browser window, play button, arrow, chart. */
export const SERVICE_SHAPES = [
  [arc(0, 0, 1, 135, 38), arc(0, 0, 1, 135, 225), arc(0, 0, 1, 225, 322)],
  [lid(1), lid(-1), arc(0, 0, 0.27, 90, 450)],
  [
    [
      [-1.15, 0.85],
      [1.15, 0.85],
    ],
    [
      [-0.62, 0.08],
      [0.3, 0.08],
    ],
    [[-1.15, 0.85], ...arc(-0.85, -0.55, 0.3, 180, 270), ...arc(0.85, -0.55, 0.3, 270, 360), [1.15, 0.85]],
  ],
  [
    [
      [-0.72, 1],
      [1.02, 0],
    ],
    [
      [-0.72, 1],
      [-0.72, -1],
    ],
    [
      [-0.72, -1],
      [1.02, 0],
    ],
  ],
  [
    [
      [-0.86, 0.14],
      [0, 1],
    ],
    [
      [0, 1],
      [0, -1],
    ],
    [
      [0, 1],
      [0.86, 0.14],
    ],
  ],
  [
    [
      [-0.85, -1],
      [-0.85, -0.35],
    ],
    [
      [0, 0.25],
      [0, -1],
    ],
    [
      [0.85, -1],
      [0.85, 1],
    ],
  ],
].map((strokes) => strokes.map(even));

/** Relative size of each service symbol, so they look equally large. */
export const SERVICE_SIZES = [1, 0.84, 0.86, 0.95, 0.98, 0.98];

const open = (...points) => ({ points, closed: false });
const curve = (points) => ({ points, closed: false });
const ring = (x, y, r) => ({ points: arc(x, y, r, 90, 450), closed: true });

/** Characters two units tall. Add a character here before using it in a `figure`. */
const GLYPHS = {
  0: {
    width: 1.2,
    strokes: [
      curve([...arc(0.6, 0.4, 0.6, 90, 180), ...arc(0.6, -0.4, 0.6, 180, 270)]),
      curve([...arc(0.6, -0.4, 0.6, -90, 0), ...arc(0.6, 0.4, 0.6, 0, 90)]),
    ],
  },
  1: { width: 0.42, strokes: [open([0, 0.62], [0.42, 1]), open([0.42, 1], [0.42, -1])] },
  2: {
    width: 1.2,
    strokes: [curve(arc(0.6, 0.4, 0.6, 170, -42)), open([1.046, -0.001], [0, -1]), open([0, -1], [1.2, -1])],
  },
  3: { width: 1.08, strokes: [curve(arc(0.54, 0.49, 0.51, 160, -90)), curve(arc(0.54, -0.49, 0.51, 90, -160))] },
  5: {
    width: 1.2,
    strokes: [open([0.13, 1], [1.08, 1]), open([0.13, 1], [0.13, 0.15]), curve(arc(0.55, -0.35, 0.65, 130, -145))],
  },
  6: { width: 1.2, strokes: [open([0.95, 1], [0.07, -0.12]), ring(0.6, -0.4, 0.6)] },
  ".": { width: 0.02, strokes: [open([0, -1], [0.02, -1])] },
  "+": { width: 1, strokes: [open([0, 0], [1, 0]), open([0.5, 0.5], [0.5, -0.5])] },
  x: { width: 0.95, strokes: [open([0, 0.25], [0.95, -1]), open([0, -1], [0.95, 0.25])] },
  "?": {
    width: 1.2,
    strokes: [curve(arc(0.6, 0.4, 0.6, 175, -45)), open([1.024, -0.024], [0.6, -0.42]), open([0.59, -1], [0.61, -1])],
  },
};

const SYMBOLS = {
  "@one": { strokes: [open([0, -0.8], [1.7, 0.8])], band: 0.44, firstColor: 0 },
  "@loop": { strokes: [ring(0, 0, 1)], band: 0.44, firstColor: 1 },
  "@team": {
    strokes: [ring(0, 0.45, 0.6), ring(-0.52, -0.45, 0.6), ring(0.52, -0.45, 0.6)],
    band: 0.44,
    firstColor: 0,
  },
};

const LETTER_GAP = 0.5;

function word(text) {
  let x = 0;
  const strokes = [];
  for (const char of text) {
    const glyph = GLYPHS[char];
    for (const { points, closed } of glyph.strokes) {
      strokes.push({ points: points.map(([px, py]) => [px + x, py]), closed });
    }
    x += glyph.width + LETTER_GAP;
  }
  return { strokes, band: 0.38, firstColor: 0 };
}

/** A symbol ("@one", "@loop", "@team") or a short text such as "2.6x", ready to draw. */
export function figureShape(name) {
  const { strokes, ...rest } = SYMBOLS[name] ?? word(name);
  const spaced = strokes.map(({ points, closed }) => ({ points: even(points), closed }));
  const all = spaced.flatMap(({ points }) => points);
  const xs = all.map(([x]) => x);
  const ys = all.map(([, y]) => y);
  return {
    ...rest,
    strokes: spaced,
    left: Math.min(...xs),
    right: Math.max(...xs),
    bottom: Math.min(...ys),
    top: Math.max(...ys),
  };
}
