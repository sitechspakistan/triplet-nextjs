// Canvas particle field that morphs through four formations:
// 0 chaos → 1 grid → 2 the Creative Triplet "C" → 3 a play button.
// `render(progress)` takes a value from 0 to 3; anything in between blends the
// two neighbouring formations, with a per-particle delay for an organic sweep.

const COLORS = {
  grey: [90, 90, 90],
  light: [150, 150, 150],
  teal: [0, 181, 188],
  coral: [241, 91, 66],
  orange: [249, 158, 28],
  navy: [90, 84, 190],
};

const deg = (d) => (d * Math.PI) / 180;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutQuad = (g) => (g < 0.5 ? 2 * g * g : 1 - (-2 * g + 2) ** 2 / 2);

/** Points scattered along an arc of the C (in a 400×400 design space). */
function arcPoints(count, from, to, color) {
  return Array.from({ length: count }, () => {
    const a = from + (to - from) * Math.random();
    const r = 140 + (Math.random() - 0.5) * 56;
    return [200 + r * Math.cos(a), 200 + r * Math.sin(a), color];
  });
}

function cPoints(count) {
  // Share of particles per stroke (teal, coral, orange); the rest form the navy joints.
  const n = (share) => Math.round(count * share);
  const points = [
    ...arcPoints(n(0.373), deg(-40), deg(-150), COLORS.teal),
    ...arcPoints(n(0.209), deg(-150), deg(-210), COLORS.coral),
    ...arcPoints(n(0.373), deg(-210), deg(-320), COLORS.orange),
  ];
  while (points.length < count) {
    const y = Math.random() < 0.5 ? 130 : 270;
    points.push([79 + (Math.random() - 0.5) * 36, y + (Math.random() - 0.5) * 36, COLORS.navy]);
  }
  return points;
}

export function createParticleField(canvas, { count = 1100 } = {}) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let formations = [];
  const particles = Array.from({ length: count }, () => ({ delay: Math.random(), phase: Math.random() * 6.28 }));

  function layout() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const wide = width > 820;
    const cx = wide ? width * 0.66 : width * 0.5;
    const cy = wide ? height * 0.5 : height * 0.62;
    const scale = Math.min(width, height) / (wide ? 560 : 760);
    const cols = Math.ceil(Math.sqrt(count * 1.4));
    const rows = Math.ceil(count / cols);
    const cell = Math.min(width * 0.4, height * 0.6) / cols;
    const c = cPoints(count);

    const chaos = [];
    const grid = [];
    const cee = [];
    const play = [];
    for (let i = 0; i < count; i++) {
      chaos.push([Math.random() * width, Math.random() * height, COLORS.grey]);
      grid.push([cx + ((i % cols) - cols / 2) * cell, cy + (Math.floor(i / cols) - rows / 2) * cell, COLORS.light]);
      cee.push([cx + (c[i][0] - 200) * scale, cy + (c[i][1] - 200) * scale, c[i][2]]);
      // Uniform random point inside the play triangle.
      let u = Math.random();
      let v = Math.random();
      if (u + v > 1) [u, v] = [1 - u, 1 - v];
      play.push([
        cx + scale * (-110 * (1 - u - v) - 110 * u + 150 * v),
        cy + scale * (-150 * (1 - u - v) + 150 * u),
        COLORS.coral,
      ]);
    }
    formations = [chaos, grid, cee, play];
  }

  function render(progress, time = 0) {
    ctx.clearRect(0, 0, width, height);
    const step = Math.min(2, Math.floor(progress));
    const local = progress - step;
    const t = time / 900;
    const from = formations[step];
    const to = formations[step + 1];

    for (let i = 0; i < count; i++) {
      const a = from[i];
      const b = to[i];
      const { delay, phase } = particles[i];
      const g = easeInOutQuad(clamp01(local * 1.6 - delay * 0.6));
      const wobble = step === 0 ? (1 - g) * 6 : 0;
      const x = a[0] + (b[0] - a[0]) * g + Math.cos(t + phase) * wobble;
      const y = a[1] + (b[1] - a[1]) * g + Math.sin(t + phase) * wobble;
      const r = a[2][0] + (b[2][0] - a[2][0]) * g;
      const gr = a[2][1] + (b[2][1] - a[2][1]) * g;
      const bl = a[2][2] + (b[2][2] - a[2][2]) * g;
      ctx.fillStyle = `rgb(${r | 0},${gr | 0},${bl | 0})`;
      ctx.fillRect(x - 1.6, y - 1.6, 3.2, 3.2);
    }
  }

  layout();
  return { layout, render };
}
