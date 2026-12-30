// Fits a visitor's logo into the New Year video: removes a plain background, trims the
// edges and adjusts the colors to the chosen look. Works on plain RGBA pixels only.

/* ---------- color helpers ---------- */
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminance([r, g, b]) {
  const f = (v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** [hue 0-360, saturation, lightness, colorfulness] */
function toHsl(red, green, blue) {
  const r = red / 255,
    g = green / 255,
    b = blue / 255,
    max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    d = max - min,
    l = (max + min) / 2;
  let h = 0;
  if (d) h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l, d];
}

function fromHsl(h, s, l) {
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [f(0), f(8), f(4)];
}

/** The nearest shade of `color` that stands out enough from the background. */
function readable(color, background, needed) {
  if (contrast(luminance(color), background) >= needed) return color;
  const [h, s, l] = toHsl(...color);
  for (let i = 1; i < 32; i++) {
    for (const direction of [1, -1]) {
      const lightness = l + direction * i * 0.03;
      if (lightness > 0.95 || lightness < 0.06) continue;
      const shade = fromHsl(h, s, lightness);
      if (contrast(luminance(shade), background) >= needed) return shade;
    }
  }
  return color;
}

const hueDistance = (a, b) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

/* ---------- cleaning ---------- */
/** Makes a plain background see-through. Returns whether there was one; `remove` false only checks. */
function clearBackground(p, w, h, remove) {
  const edge = [];
  for (let i = 0; i < w; i += Math.max(1, w >> 6)) edge.push(i, (h - 1) * w + i);
  for (let j = 0; j < h; j += Math.max(1, h >> 6)) edge.push(j * w, j * w + w - 1);
  const solid = edge.filter((e) => p[e * 4 + 3] > 245);
  if (solid.length <= edge.length * 0.9) return false;

  const middle = [0, 1, 2].map((q) => solid.map((e) => p[e * 4 + q]).sort((a, b) => a - b)[solid.length >> 1]);
  const distance = (i) =>
    Math.max(Math.abs(p[i] - middle[0]), Math.abs(p[i + 1] - middle[1]), Math.abs(p[i + 2] - middle[2]));
  if (solid.filter((e) => distance(e * 4) < 26).length <= solid.length * 0.86) return false;
  if (!remove) return true;

  let farthest = 0;
  for (let i = 0; i < p.length; i += 4) farthest = Math.max(farthest, distance(i));
  const full = Math.min(110, Math.max(40, farthest * 0.6));
  for (let i = 0; i < p.length; i += 4) {
    const alpha = Math.min(1, Math.max(0, (distance(i) - 10) / (full - 10)));
    // Take the background's color out of soft edges.
    if (alpha < 1 && alpha > 0) {
      for (let q = 0; q < 3; q++) p[i + q] = Math.max(0, Math.min(255, (p[i + q] - (1 - alpha) * middle[q]) / alpha));
    }
    p[i + 3] = Math.round(p[i + 3] * alpha);
  }
  return true;
}

/** The logo's three main hues, each with its weight. */
function mainHues(p) {
  const bins = new Float64Array(36);
  for (let i = 0; i < p.length; i += 4) {
    if (p[i + 3] < 128) continue;
    const [hue, , , colorfulness] = toHsl(p[i], p[i + 1], p[i + 2]);
    if (colorfulness >= 0.16) bins[(hue / 10) | 0] += colorfulness;
  }
  const hues = [];
  while (hues.length < 3) {
    const most = Math.max(...bins);
    if (most <= 0 || (hues.length && most < hues[0].weight * 0.05)) break;
    const at = bins.indexOf(most);
    let weight = 0;
    for (let d = -2; d <= 2; d++) {
      const bin = (at + d + 36) % 36;
      weight += bins[bin];
      bins[bin] = 0;
    }
    hues.push({ hue: at * 10 + 5, weight });
  }
  return hues;
}

/**
 * Cleans and trims a logo ({ data, width, height }). Returns { data, width, height,
 * hadBackground, hues }, or null when nothing is left to see.
 */
export function cleanLogo({ data, width, height }, removeBackground) {
  const p = new Uint8ClampedArray(data);
  const hadBackground = clearBackground(p, width, height, removeBackground);
  let x0 = width,
    y0 = height,
    x1 = -1,
    y1 = -1;
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      if (p[(j * width + i) * 4 + 3] <= 24) continue;
      if (i < x0) x0 = i;
      if (i > x1) x1 = i;
      if (j < y0) y0 = j;
      if (j > y1) y1 = j;
    }
  }
  if (x1 < 0) return null;
  const w = x1 - x0 + 1,
    h = y1 - y0 + 1,
    out = new Uint8ClampedArray(w * h * 4);
  for (let j = 0; j < h; j++) {
    const from = ((y0 + j) * width + x0) * 4;
    out.set(p.subarray(from, from + w * 4), j * w * 4);
  }
  return { data: out, width: w, height: h, hadBackground, hues: mainHues(out) };
}

/* ---------- coloring ---------- */
/** True when white artwork sits directly on a black shape: then both must keep their color. */
function whiteOnBlack({ data: p, width, height }) {
  let hits = 0,
    rows = 0;
  for (let y = 0; y < height; y += 3) {
    let last = 0,
      at = -9,
      hit = false;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const [, , lightness, colorfulness] = toHsl(p[i], p[i + 1], p[i + 2]);
      if (p[i + 3] < 200 || colorfulness >= 0.16) {
        last = 0;
        continue;
      }
      const kind = lightness < 0.3 ? 1 : lightness > 0.85 ? 2 : 0;
      if (!kind) continue;
      if (last && kind !== last && x - at < 9) hit = true;
      last = kind;
      at = x;
    }
    rows++;
    if (hit) hits++;
  }
  return hits > rows * 0.15;
}

/** Gives each main logo color its own color of the look, nearest hues first. */
function pairHues(hues, accents) {
  const pairs = hues.flatMap(({ hue }, i) => accents.map((color, j) => [hueDistance(hue, toHsl(...color)[0]), i, j]));
  pairs.sort((a, b) => a[0] - b[0]);
  const picked = [];
  const used = new Set();
  for (const [, i, j] of pairs) {
    if (picked[i] !== undefined || used.has(j)) continue;
    picked[i] = j;
    used.add(j);
  }
  return picked;
}

/** Colors a cleaned logo for a look. Returns the pixels of the logo and of its hard shadow. */
export function dressLogo(logo, { colors }, blend) {
  const p = new Uint8ClampedArray(logo.data),
    shadow = new Uint8ClampedArray(p.length),
    background = luminance(rgb(colors.bg)),
    accents = [colors.main, colors.accent, colors.highlight].map(rgb),
    accentShades = accents.map((color) => readable(color, background, 1.9)),
    picked = pairHues(logo.hues, accents),
    keepNeutrals = whiteOnBlack(logo),
    shadowColor = rgb(colors.accent);

  // Small details that are hard to see keep their color; large ones are made readable.
  let hard = 0,
    ink = 0;
  for (let i = 0; i < p.length; i += 28) {
    if (p[i + 3] < 128) continue;
    ink++;
    const color = [p[i], p[i + 1], p[i + 2]];
    if (toHsl(...color)[3] >= 0.13 && contrast(luminance(color), background) < 2.1) hard++;
  }
  const onlyDetails = hard < ink * 0.07;

  function recolor(color) {
    const [hue, , lightness, colorfulness] = toHsl(...color);
    const neutral = colorfulness < 0.13;
    if (blend === "white") return [255, 255, 255];
    if (blend === "match") {
      if (neutral) return keepNeutrals ? color : [255, 255, 255];
      let nearest = 0;
      logo.hues.forEach((h, i) => {
        if (hueDistance(h.hue, hue) < hueDistance(logo.hues[nearest].hue, hue)) nearest = i;
      });
      const [h, s, l] = toHsl(...accentShades[picked[nearest] ?? 0]);
      return fromHsl(h, s, Math.min(0.94, Math.max(0.12, l + (lightness - 0.5) * 0.3)));
    }
    if (blend === "blend") {
      if (!neutral) return onlyDetails ? color : readable(color, background, 2.1);
      if (!keepNeutrals && contrast(luminance(color), background) < 4.5) return [255, 255, 255];
    }
    return color;
  }

  const done = new Map();
  for (let i = 0; i < p.length; i += 4) {
    if (!p[i + 3]) continue;
    const key = ((p[i] >> 2) << 12) | ((p[i + 1] >> 2) << 6) | (p[i + 2] >> 2);
    let pair = done.get(key);
    if (!pair) {
      const face = recolor([p[i], p[i + 1], p[i + 2]]);
      pair = [face, toHsl(...face)[2] > 0.86 ? shadowColor : [255, 255, 255]];
      done.set(key, pair);
    }
    p.set(pair[0], i);
    shadow.set(pair[1], i);
    shadow[i + 3] = p[i + 3];
  }
  return { face: p, shadow };
}

/** The id of the look that suits the logo best, or null for a logo without colors. */
export function bestLook({ hues }, looks) {
  if (!hues.length) return null;
  const total = hues.reduce((sum, { weight }) => sum + weight, 0);
  const score = ({ colors }) => {
    const [bgHue, bgSaturation] = toHsl(...rgb(colors.bg));
    const accents = [colors.main, colors.accent, colors.highlight].map((hex) => toHsl(...rgb(hex))[0]);
    return hues.reduce((sum, { hue, weight }) => {
      const near = Math.min(...accents.map((accent) => hueDistance(hue, accent)));
      const lost = hueDistance(hue, bgHue) < 32 && bgSaturation > 0.35 ? 0.35 : 0;
      return sum + (weight / total) * (1 - near / 180 - lost);
    }, 0);
  };
  return looks.reduce((best, look) => (score(look) > score(best) ? look : best)).id;
}
