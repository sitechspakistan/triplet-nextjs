// Drawing for the /brand-partner line art: each stroke becomes a band of fine
// parallel lines, like an engraving. Only canvas code here; when to draw is
// decided in animate.js.
import { POINTS, SERVICE_SHAPES, SERVICE_SIZES, clamp, ease, mix } from "./shapes";

export const COLORS = ["#00b5bc", "#f15b42", "#f99e1c"];

/** Direction across the line at every point. A closed line wraps around its ends. */
function normals(points, closed) {
  const last = points.length - 1;
  return points.map((_, i) => {
    const a = points[closed && i === 0 ? last - 1 : Math.max(0, i - 1)];
    const b = points[closed && i === last ? 1 : Math.min(last, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const length = Math.hypot(dx, dy) || 1;
    return [-dy / length, dx / length];
  });
}

/**
 * One stroke as a band of lines.
 *  - x, y, scale: where the shape's origin goes on the canvas, and its size
 *  - width:  band width, in shape units
 *  - gap:    distance between lines, in pixels
 *  - closed: 0 for rounded ends, 1 for a ring, in between while one turns into the other
 *  - drawn:  0 to 1, how much of the stroke is there; the lines finish one after another
 */
export function drawBand(
  g,
  points,
  { x = 0, y = 0, scale = 1, width, gap, lineWidth = 1.15, color, closed = 0, drawn = 1, minLines = 7, faint = 0.42 }
) {
  const last = points.length - 1;
  const across = normals(points, closed === 1);
  const lines = Math.max(minLines, Math.round((width * scale) / gap));
  g.strokeStyle = color;
  g.lineWidth = lineWidth;

  for (let line = 0; line < lines; line++) {
    const v = (line / (lines - 1)) * 2 - 1;
    const offset = (v * width) / 2;
    const cap = ((Math.sqrt(Math.max(0, 1 - v * v)) * width) / 2) * (1 - closed);
    const progress = ease(clamp(drawn * 1.7 - (line / lines) * 0.7));
    const end = drawn >= 1 ? points.length : Math.floor(points.length * progress);
    if (end < 2) continue;

    g.globalAlpha = faint + (1 - faint) * Math.abs(Math.sin((v + 1) * 1.35 + 0.25));
    g.beginPath();
    for (let i = 0; i < end; i++) {
      const [nx, ny] = across[i];
      let px = points[i][0] + nx * offset;
      let py = points[i][1] + ny * offset;
      // Longer lines in the middle give the band round ends.
      if (i === 0) {
        px -= ny * cap;
        py += nx * cap;
      }
      if (i === last) {
        px += ny * cap;
        py -= nx * cap;
      }
      if (i === 0) g.moveTo(x + px * scale, y - py * scale);
      else g.lineTo(x + px * scale, y - py * scale);
    }
    g.stroke();
  }
  g.globalAlpha = 1;
}

/** A service symbol. `position` runs from 0 to 5; in between, one turns into the next. */
export function drawService(g, position, { x, y, size, width = 0.46, gap = 4.6, lineWidth = 1.15, drawn = 1 }) {
  const from = Math.min(SERVICE_SHAPES.length - 2, Math.floor(position));
  const t = position - from;
  const scale = size * mix(SERVICE_SIZES[from], SERVICE_SIZES[from + 1], ease(t));

  for (let stroke = 0; stroke < 3; stroke++) {
    const u = ease(clamp(t * 1.3 - stroke * 0.15));
    const a = SERVICE_SHAPES[from][stroke];
    const b = SERVICE_SHAPES[from + 1][stroke];
    const points = Array.from({ length: POINTS }, (_, i) => [mix(a[i][0], b[i][0], u), mix(a[i][1], b[i][1], u)]);
    // Only the pupil of the eye (symbol 1, third stroke) is a ring.
    const ring = stroke === 2 ? (from === 1 ? 1 - u : from === 0 ? u : 0) : 0;
    drawBand(g, points, {
      x,
      y,
      scale,
      width,
      gap,
      lineWidth,
      color: COLORS[stroke],
      closed: ring,
      drawn,
      minLines: 12,
      faint: 0.34,
    });
  }
}

/** A number, word or symbol from figureShape(), fitted to the canvas. */
export function drawFigure(g, shape, { width, height, align = "left", drawn = 1 }) {
  const { strokes, band, firstColor, left, right, bottom, top } = shape;
  const scale = Math.min((width - 4) / (right - left + band), (height - 4) / (top - bottom + band));
  const start = align === "right" ? width - (right - left + band) * scale - 2 : 2;

  strokes.forEach(({ points, closed }, i) =>
    drawBand(g, points, {
      x: start + (band / 2 - left) * scale,
      y: height / 2 + ((bottom + top) / 2) * scale,
      scale,
      width: band,
      gap: Math.max(2.7, Math.min(4.6, scale * 0.024)),
      color: COLORS[(i + firstColor) % 3],
      closed: closed ? 1 : 0,
      drawn: drawn >= 1 ? 1 : clamp(drawn * 1.4 - (i / strokes.length) * 0.4),
    })
  );
}

const STRANDS = 7;
const STRAND_LINES = 7;
const STRAND_ORDER = [4, 1, 6, 0, 5, 2, 3];
const STRAND_POINTS = 160;

/** Seven strands from the names on the left (x = `from`) to `to`: 0 is a tangle, 1 a single neat band. */
export function drawStrands(g, tidy, { width, height, from, to }) {
  const small = width <= 760;
  const gap = small ? 2.3 : 3.7;
  const middle = height / 2;
  const half = middle - (STRANDS / 2 + 1) * gap;
  g.lineWidth = small ? 1 : 1.15;

  for (let i = 0; i < STRANDS; i++) {
    const startY = (height * (i + 0.5)) / STRANDS;
    const endY = mix((height * (STRAND_ORDER[i] + 0.5)) / STRANDS, middle + (i - 3) * STRAND_LINES * gap, tidy);
    const points = [];
    for (let p = 0; p <= STRAND_POINTS; p++) {
      const u = p / STRAND_POINTS;
      const mess = (1 - tidy) * Math.max(0, Math.sin(Math.PI * u)) ** 1.4;
      const swing = Math.min(height, width * (small ? 1.2 : 0.62)) * (small ? 0.3 : 0.4);
      const y =
        mix(startY, endY, ease(clamp((u - 0.06) / 0.56))) +
        mess * swing * Math.sin(u * (small ? 6 : 9 + i * 0.8) + i * 2.1);
      points.push([
        mix(from, to, u) + mess * (to - from) * 0.045 * Math.sin(u * 12 + i * 1.7),
        // Bends the wildest loops back inside the canvas.
        mix(middle + half * Math.tanh((y - middle) / half), y, 1 - mess),
      ]);
    }

    const across = normals(points, false);
    g.strokeStyle = COLORS[i % 3];
    for (let line = 0; line < STRAND_LINES; line++) {
      const offset = (line - (STRAND_LINES - 1) / 2) * gap;
      g.globalAlpha = 0.6 + 0.4 * Math.sin((Math.PI * (line + 0.5)) / STRAND_LINES);
      g.beginPath();
      points.forEach(([x, y], p) => g.lineTo(x + across[p][0] * offset, y + across[p][1] * offset));
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

/** Darkens what is drawn so far, so text stays readable on top. `fill` is a colour or gradient. */
export function fade(g, width, height, fill) {
  g.globalCompositeOperation = "destination-out";
  g.fillStyle = fill;
  g.fillRect(0, 0, width, height);
  g.globalCompositeOperation = "source-over";
}
