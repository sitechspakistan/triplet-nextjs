// Christmas video engine for /christmas-gift. It draws a 12-second vertical video
// on a canvas (every frame is a pure function of time) and turns it into an MP4
// inside the visitor's browser, with no server work.
//
// Browser only: load it with import() from an effect or an event handler.
import { TEMPLATES } from "@/data/christmas-gift";

const W = 1080,
  H = 1920,
  FPS = 30,
  DUR = 12,
  AUDIO_BITRATE = 128000;

// Colours and fixed greetings; a template's `text` can replace any of them.
// | = new line, *stars* = accent, {company} = the company name.
const BASE = {
  headlineFont: "Georgia",
  headlineWeight: 400,
  secondaryFont: "Georgia",
  gold: "#f6b553",
  light: "#ffffff",
  opening: { small: "This Christmas…", headline: "Your message|appears *here.*" },
  hero: { small: "Season’s greetings from", headline: "{company}", points: "" },
  wish: { headline: "A bright|new year|*awaits.*", sub: "Warm wishes|for *2027.*" },
  end: {
    headline: "Happy|Christmas",
    sub: "from {company}",
    message: "Thank you for a wonderful year.|Visit us any time at",
    website: "yourwebsite.com",
    signoff: "",
  },
};
let CONFIG = structuredClone(BASE);

// The canvas being drawn on.
let g = null;

/* ---------- colour themes: cool tones shift, warm tones stay ---------- */
let THEME = { hue: 0, sat: 1 },
  K = 1;
const memo = new Map();
function TH(c) {
  if (typeof c !== "string" || (!THEME.hue && THEME.sat === 1)) return c;
  const key = THEME.hue + "/" + THEME.sat + c;
  if (memo.has(key)) return memo.get(key);
  let r,
    g,
    b,
    a = 1,
    out = c;
  if (c[0] === "#" && c.length === 7) [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  else {
    const m = c.match(/^rgba?\(([^)]+)\)/);
    if (m) [r, g, b, a = 1] = m[1].split(",").map(Number);
  }
  if (r !== undefined) {
    const x = Math.max(r, g, b),
      n = Math.min(r, g, b),
      d = x - n,
      l = (x + n) / 510;
    let h = !d ? 0 : x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
    if (d > 4 && h > 215 && h < 318) {
      const s = d / 255 / (1 - Math.abs(2 * l - 1));
      out = `hsla(${(h + THEME.hue + 360) % 360},${Math.min(100, s * 100 * THEME.sat)}%,${l * 100}%,${a})`;
    }
  }
  if (memo.size < 4000) memo.set(key, out);
  return out;
}

/* ---------- helpers ---------- */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, p) => a + (b - a) * p;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const out3 = (p) => 1 - Math.pow(1 - p, 3),
  io3 = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  lin = (p) => p;
const rng = (s) => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
function poly(pts, fill) {
  g.beginPath();
  pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
  g.closePath();
  if (fill) {
    g.fillStyle = TH(fill);
    g.fill();
  }
}
function shape(d, fill) {
  const p = new Path2D(d);
  g.fillStyle = TH(fill);
  g.fill(p);
  return p;
}
function dot(x, y, r, fill) {
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fillStyle = TH(fill);
  g.fill();
}
function lg(x0, y0, x1, y1, ...s) {
  const q = g.createLinearGradient(x0, y0, x1, y1);
  s.forEach(([o, c]) => q.addColorStop(o, TH(c)));
  return q;
}
function rg(x, y, r, ...s) {
  const q = g.createRadialGradient(x, y, 0, x, y, r);
  s.forEach(([o, c]) => q.addColorStop(o, TH(c)));
  return q;
}
function glow(x, y, rx, ry, ...s) {
  g.save();
  g.translate(x, y);
  g.scale(1, ry / rx);
  g.fillStyle = rg(0, 0, rx, ...s);
  g.fillRect(-rx, -rx, 2 * rx, 2 * rx);
  g.restore();
}
function star4(x, y, r, fill, rot = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2,
      b = a + Math.PI / 4;
    g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    g.lineTo(Math.cos(b) * r * 0.42, Math.sin(b) * r * 0.42);
  }
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.restore();
}

/* ---------- camera: scale, pan, and the height of each depth layer ---------- */
//        time  scale  pan  moon  mountains  lodge floor  easing into this key
const CAM = [
  [0, 1, 0, 753, 948, 1680, lin],
  [3.0, 0.965, 0, 672, 860, 1567, lin],
  [4.2, 0.893, 0, 493, 667, 1319, io3],
  [6.1, 0.898, 0, 486, 662, 1323, lin],
  [7.1, 0.922, -41, 560, 741, 1415, io3],
  [8.3, 0.922, -41, 560, 741, 1415, lin],
  [9.5, 0.99, 0, 822, 1030, 1740, io3],
  [12, 0.985, 0, 820, 1028, 1737, lin],
];
function camera(t) {
  let i = 1;
  while (i < CAM.length - 1 && t > CAM[i][0]) i++;
  const a = CAM[i - 1],
    b = CAM[i],
    p = b[6](prog(t, a[0], b[0]));
  const v = (k) => lerp(a[k], b[k], p);
  return { s: v(1), px: v(2), moon: v(3), mt: v(4), fl: v(5) };
}
function layer(c, y, ref, fn) {
  g.save();
  g.translate(540 + c.px, y);
  g.scale(c.s, c.s);
  g.translate(-540, -ref);
  fn();
  g.restore();
}

/* ---------- grain ---------- */
const grain = (() => {
  const n = 540,
    k = document.createElement("canvas");
  k.width = n;
  k.height = n;
  const q = k.getContext("2d"),
    r = rng(7),
    a = new Float32Array(n * n).map(() => r() + r() - 1),
    im = q.createImageData(n, n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let v = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) v += a[((y + j + n) % n) * n + ((x + i + n) % n)];
      const o = (y * n + x) * 4,
        z = clamp(128 + v * 30 + a[y * n + x] * 14, 0, 255);
      im.data[o] = im.data[o + 1] = im.data[o + 2] = z;
      im.data[o + 3] = 255;
    }
  q.putImageData(im, 0, 0);
  return k;
})();
function drawGrain() {
  g.save();
  g.globalCompositeOperation = "overlay";
  g.globalAlpha = 0.24;
  g.imageSmoothingEnabled = true;
  for (let y = 0; y < H; y += 864) for (let x = 0; x < W; x += 864) g.drawImage(grain, x, y, 864, 864);
  g.restore();
}

/* ---------- sky, moon, mountains ---------- */
function sky(c) {
  const k = 1 - ((753 - c.moon) / 260) * 0.31;
  g.fillStyle = lg(
    0,
    0,
    0,
    1200 * k,
    [0, "#17123a"],
    [0.1, "#1f1a48"],
    [0.225, "#272559"],
    [0.375, "#363174"],
    [0.525, "#4a418a"],
    [0.675, "#5e519f"],
    [0.775, "#6d5ca9"],
    [0.88, "#7d6ab4"],
    [1, "#8f7abc"]
  );
  g.fillRect(0, 0, W, H);
}
function moon(c) {
  layer(c, c.moon, 753, () => {
    glow(802, 753, 330, 330, [0, "rgba(240,205,205,.6)"], [0.3, "rgba(205,175,215,.24)"], [1, "rgba(170,140,210,0)"]);
    dot(802, 753, 66, "#fff0d2");
    dot(781, 735, 13, "rgba(214,190,160,.45)");
    dot(822, 774, 8, "rgba(214,190,160,.45)");
  });
}
function peak(x, y, k) {
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  shape(
    "M0 0 C-60 62 -110 118 -158 170 Q-220 236 -300 258 L-300 900 L262 900 L262 252 Q195 225 118 118 Q60 50 0 0Z",
    lg(0, 0, 0, 420, [0, "#8a7dc0"], [0.4, "#9688c7"], [1, "#9d90cc"])
  );
  shape("M0 0 Q60 50 118 118 Q180 205 230 238 L96 238 Q78 160 34 88Z", "rgba(98,84,160,.42)");
  poly(
    [
      [0, 0],
      [-45, 53],
      [-23, 107],
      [10, 58],
      [34, 88],
    ],
    "#d9d1ee"
  );
  poly(
    [
      [0, 0],
      [34, 88],
      [58, 66],
    ],
    "#a99dd2"
  );
  g.restore();
}
function mountains(c) {
  layer(c, c.mt, 947, () => {
    peak(1131, 1060, 0.74);
    peak(187, 1014, 1);
    peak(745, 947, 1);
    g.fillStyle = lg(0, 1130, 0, 1420, [0, "rgba(152,138,200,0)"], [0.35, "rgba(152,138,200,1)"], [1, "#9486c6"]);
    g.fillRect(-200, 1130, 1500, 1200);
  });
}

/* ---------- forest, lodge, tree ---------- */
const FIR = [
  [-60, 1390],
  [3, 1398],
  [25, 1440],
  [55, 1410],
  [83, 1430],
  [130, 1425],
  [221, 1355],
  [262, 1420],
  [300, 1388],
  [366, 1378],
  [406, 1396],
  [436, 1430],
  [472, 1410],
  [500, 1425],
  [535, 1400],
  [562, 1395],
  [597, 1390],
  [640, 1350],
  [672, 1412],
  [715, 1365],
  [762, 1375],
  [795, 1415],
  [823, 1440],
  [850, 1397],
  [880, 1430],
  [907, 1415],
  [930, 1440],
  [960, 1373],
  [990, 1408],
  [1018, 1360],
  [1060, 1425],
  [1080, 1412],
  [1120, 1380],
  [1160, 1400],
];
function forest() {
  const r = rng(3);
  shape("M-200 1400 Q120 1385 420 1412 Q700 1370 900 1392 Q1100 1410 1300 1400 V1700 H-200Z", "rgba(122,108,178,.55)");
  g.fillStyle = lg(0, 1470, 0, 1590, [0, "rgba(98,86,158,0)"], [0.35, "#6358a0"], [1, "#54498f"]);
  g.fillRect(-200, 1470, 1500, 130);
  for (const [x, y] of FIR) {
    const h = (1512 - y) * (0.86 + r() * 0.16),
      w = h * 0.33,
      big = y < 1398;
    if (big)
      poly(
        [
          [x - w * 0.55, y + h * 0.8],
          [x + w * 0.55, y + h * 0.8],
          [x + w * 0.95, y + h * 1.3],
          [x - w * 0.95, y + h * 1.3],
        ],
        "#352b72"
      );
    poly(
      [
        [x, y],
        [x + w, y + h],
        [x - w, y + h],
      ],
      "#382e76"
    );
    poly(
      [
        [x, y],
        [x - w * 0.42, y + h * 0.42],
        [x + w * 0.1, y + h * 0.3],
        [x + w * 0.03, y + h * 0.12],
      ],
      "#a194cf"
    );
  }
}
function ground() {
  g.fillStyle = lg(
    0,
    1580,
    0,
    2300,
    [0, "#b9afdf"],
    [0.13, "#b1a4d6"],
    [0.27, "#a192cc"],
    [0.42, "#8374b8"],
    [0.62, "#6354a0"],
    [0.85, "#41367a"],
    [1, "#33295f"]
  );
  shape("M-200 1582 Q300 1578 640 1582 Q860 1597 1300 1592 V2700 H-200Z", g.fillStyle);
  glow(290, 1700, 560, 150, [0, "rgba(240,160,110,.62)"], [0.45, "rgba(236,160,130,.42)"], [1, "rgba(220,160,170,0)"]);
  glow(690, 1650, 130, 60, [0, "rgba(245,175,130,.5)"], [1, "rgba(240,170,150,0)"]);
}
function lodge(t) {
  shape("M30 1444 Q160 1410 332 1405 Q210 1436 30 1444Z", "rgba(205,196,232,.72)");
  poly(
    [
      [-55, 1514],
      [645, 1490],
      [650, 1505],
      [631, 1534],
      [-55, 1534],
    ],
    "#4b2c25"
  );
  g.fillStyle = "#3a2435";
  g.fillRect(-50, 1524, 44, 155);
  g.fillRect(604, 1510, 27, 169);
  shape(
    "M-66 1532 Q120 1425 335 1425 Q520 1428 660 1487 Q668 1497 655 1501 L640 1498 Q500 1466 330 1463 Q130 1468 -66 1540Z",
    "#b3a7dc"
  );
  shape(
    "M-66 1530 Q120 1425 335 1425 Q520 1428 658 1485 Q668 1494 655 1499 Q500 1460 330 1457 Q130 1462 -66 1536Z",
    "#ece6fb"
  );
  g.fillStyle = lg(0, 1532, 0, 1677, [0, "#ffd981"], [0.4, "#ffbf5e"], [1, "#f5863a"]);
  g.fillRect(-11, 1532, 619, 145);
  for (const [x, y, k] of [
    [74, 1565, 1],
    [141, 1576, 0.88],
    [273, 1558, 1.04],
    [435, 1570, 0.95],
    [495, 1581, 0.84],
  ]) {
    const sx = Math.sin(t * 1.1 + x) * 2;
    g.fillStyle = "rgba(150,82,44,.74)";
    g.beginPath();
    g.arc(x + sx, y + 15 * k, 15.5 * k, 0, 7);
    g.fill();
    g.beginPath();
    g.moveTo(x - 27 * k + sx, 1674);
    g.bezierCurveTo(x - 29 * k + sx, y + 12 * k, x + 29 * k + sx, y + 12 * k, x + 27 * k + sx, 1674);
    g.fill();
  }
  g.fillStyle = "#43262c";
  for (let x = 54; x < 600; x += 70) g.fillRect(x - 2.5, 1532, 5, 146);
  g.fillRect(-11, 1585, 619, 4.5);
  g.fillRect(-50, 1676, 681, 3.5);
  for (let i = 0; i < 26; i++) {
    const x = -44 + i * 27,
      y = 1534 - i * 0.95 + Math.sin(i * 1.35) * 5 - (i > 18 ? (i - 18) * 1.6 : 0),
      a = 0.62 + 0.38 * Math.sin(t * 4 + i * 2.1);
    dot(x, y, 9, `rgba(255,205,100,${0.12 * a})`);
    dot(x, y, 5.6, `rgba(255,222,128,${0.55 + 0.45 * a})`);
  }
}
function tree(t) {
  const T = [
    [709, 772, 1412, 16],
    [688, 779, 1477, 46],
    [665, 802, 1530, 54],
    [645, 834, 1578, 58],
    [628, 856, 1626, 60],
    [605, 876, 1673, 62],
  ];
  for (const [a, b, y, h] of T) {
    const m = (a + b) / 2 - 6;
    shape(`M${a} ${y} Q${m} ${y - h * 1.32} ${b} ${y} Q${m} ${y - h * 0.42} ${a} ${y}Z`, "#28245f");
    shape(
      `M${a + 4} ${y - 4} Q${m} ${y - h * 1.42} ${b - (b - a) * 0.2} ${y - h * 0.28} Q${m - 4} ${y - h * 0.92} ${a + 4} ${y - 4}Z`,
      "#d6cdf0"
    );
  }
  const r = rng(12),
    col = ["#ffc963", "#ffd985", "#f79c82", "#ffc963"];
  for (let i = 0; i < 34; i++) {
    const p = Math.sqrt(r()),
      y = 1400 + p * 262,
      x = 738 + (r() * 2 - 1) * (22 + p * 88),
      a = 0.55 + 0.45 * Math.sin(t * 5 + i * 1.9);
    g.globalAlpha = 0.45 + 0.55 * a;
    dot(x, y, 3.6 + r() * 2, col[i % 4]);
  }
  g.globalAlpha = 1;
  const q = 1 + 0.07 * Math.sin(t * 5);
  glow(738, 1368, 48 * q, 48 * q, [0, "rgba(255,170,90,.75)"], [1, "rgba(255,150,90,0)"]);
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      R = i % 2 ? 11 : 25;
    g[i ? "lineTo" : "moveTo"](738 + Math.cos(a) * R, 1368 + Math.sin(a) * R);
  }
  g.closePath();
  g.fillStyle = "#ffdb86";
  g.fill();
}

/* ---------- sleigh ---------- */
const pathY = (x) => {
    const u = 900 - x;
    return 648 + 0.1498 * u + 0.0001185 * u * u;
  },
  pathA = (x) => -Math.atan(0.1498 + 0.000237 * (900 - x));
function sleigh(t) {
  if (t > 3.1) return;
  const nose = 1219 - 632 * t,
    ink = TH("#1d1646");
  const at = (x, fn) => {
    g.save();
    g.translate(x, pathY(x));
    g.rotate(pathA(x));
    fn();
    g.restore();
  };
  const r = rng(5);
  for (let i = 0; i < 46; i++) {
    const d = i * 7.2 + r() * 6,
      x = nose + 455 + d,
      a = (1 - i / 46) * (0.55 + 0.45 * Math.sin(t * 14 + i * 3)),
      j = (r() - 0.5) * 13;
    g.globalAlpha = clamp(a + 0.1);
    dot(x, pathY(x) + 16 + j, 1.6 + r() * 2.6, "#f6cf72");
  }
  g.globalAlpha = 1;
  g.lineCap = "round";
  at(nose + 305, () => {
    g.strokeStyle = "rgba(246,200,110,.7)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-8, -4);
    g.lineTo(42, 3);
    g.stroke();
  });
  for (let i = 0; i < 4; i++)
    at(nose + 38 + i * 75.5, () => {
      g.fillStyle = g.strokeStyle = ink;
      const s = Math.sin(t * 15 + i * 1.5);
      g.beginPath();
      g.ellipse(0, 0, 28, 11.5, -0.04, 0, 7);
      g.fill();
      g.lineWidth = 4.6;
      for (const [x, k] of [
        [-16, s],
        [-9, -s],
        [15, -s],
        [21, s],
      ]) {
        g.beginPath();
        g.moveTo(x, 5);
        g.lineTo(x + k * 8 + 1, 36);
        g.stroke();
      }
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(-21, -3);
      g.lineTo(-45, -24);
      g.stroke();
      g.beginPath();
      g.ellipse(-50, -26, 9, 5, -0.25, 0, 7);
      g.fill();
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(-46, -29);
      g.lineTo(-49, -43);
      g.moveTo(-48, -37);
      g.lineTo(-56, -41);
      g.moveTo(-46, -29);
      g.lineTo(-39, -42);
      g.moveTo(-42, -36);
      g.lineTo(-34, -38);
      g.stroke();
    });
  at(nose + 405, () => {
    g.fillStyle = g.strokeStyle = ink;
    shape("M-56 16 Q0 14 26 4 Q46 -6 48 -44 L58 -46 Q62 -2 40 14 Q18 28 -50 30Z", ink);
    dot(7, -23, 14, ink);
    dot(35, -29, 17, ink);
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(-60, 42);
    g.lineTo(36, 42);
    g.quadraticCurveTo(74, 42, 80, 18);
    g.stroke();
  });
}

/* ---------- Santa ---------- */
function santaPos(t) {
  const e = 1 - out3(prog(t, 3.35, 4.15)),
    a = io3(prog(t, 6.22, 7.12)),
    b = io3(prog(t, 8.3, 9.5)),
    d = prog(t, 4.2, 6);
  return { x: 760 * e + 7 * d - 27 * a + 30 * b, y: 460 * e + 20 * d + 77 * a + 332 * b + Math.sin(t * 2.2) * 2 };
}
function armPose(t) {
  const p = io3(prog(t, 6.13, 6.76)),
    wob = Math.sin((t - 6.8) * 3) * prog(t, 6.8, 7.2) * 1.5,
    sw = Math.sin(t * 2) * (1 - p) * 1.5;
  const up = ((lerp(8, 121, p) + wob + sw) * Math.PI) / 180,
    fo = ((lerp(2, 149, p) + wob * 1.6 + sw) * Math.PI) / 180;
  const S = [668, 1448],
    l1 = lerp(190, 200, p),
    l2 = lerp(143, 152, p),
    E = [S[0] - Math.sin(up) * l1, S[1] + Math.cos(up) * l1],
    K = [E[0] - Math.sin(fo) * l2, E[1] + Math.cos(fo) * l2];
  return { p, S, E, K, up, fo };
}
function limb(A, B, wa, wb, ang, fill, rim) {
  const nx = -Math.cos(ang),
    ny = -Math.sin(ang);
  const q = (P, w) => [P[0] + nx * w, P[1] + ny * w];
  poly([q(A, wa), q(B, wb), q(B, -wb), q(A, -wa)], fill);
  if (rim) poly([q(A, wa + 2), q(B, wb + 2), q(B, wb - rim), q(A, wa - rim)], "#b4552f");
}
function santa(t) {
  if (t < 3.35) return;
  const o = santaPos(t),
    arm = armPose(t);
  g.save();
  g.translate(o.x, o.y);
  const { p, S, E, K, up, fo } = arm,
    hand = [K[0] - Math.sin(fo) * 18, K[1] + Math.cos(fo) * 18];
  // coat
  const coat =
    "M585 2400 L587 1905 Q592 1760 604 1640 Q612 1500 636 1440 Q668 1392 742 1388 L930 1388 Q1010 1402 1044 1436 Q1130 1500 1150 1700 L1160 2400Z";
  shape(coat, lg(590, 0, 1110, 0, [0, "#9c2f30"], [0.35, "#8a2231"], [0.7, "#6c1829"], [1, "#401022"]));
  g.save();
  g.clip(new Path2D(coat));
  shape("M560 2400 L570 1380 L735 1384 Q668 1408 650 1450 Q632 1560 626 1700 L632 2400Z", "#b9592f");
  const L = lerp(1, 0.35, p);
  glow(
    620,
    1900,
    330,
    330,
    [0, `rgba(255,150,60,${0.55 * L + 0.08})`],
    [0.4, `rgba(230,95,45,${0.24 * L + 0.05})`],
    [1, "rgba(200,60,40,0)"]
  );
  g.strokeStyle = "rgba(66,12,30,.55)";
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(893, 1450);
  g.quadraticCurveTo(912, 1650, 912, 2400);
  g.stroke();
  g.restore();
  // lantern light
  glow(
    hand[0],
    hand[1] + 70,
    175,
    175,
    [0, `rgba(255,175,85,${lerp(0.5, 0.55, Math.sin(p * Math.PI))})`],
    [0.45, "rgba(255,150,80,.2)"],
    [1, "rgba(255,140,80,0)"]
  );
  // arm
  const cloth = lg(S[0], S[1], K[0], K[1], [0, "#7b1829"], [0.6, "#861c2b"], [1, p > 0.5 ? "#b04a2c" : "#841b2d"]);
  dot(E[0], E[1], 49, cloth);
  limb(S, E, 58, 50, up, cloth, 15);
  limb(E, K, 51, 40, fo, cloth, 12);
  g.save();
  g.translate(K[0], K[1]);
  g.rotate(fo);
  g.filter = `blur(${1.5 * K}px)`;
  g.beginPath();
  g.ellipse(0, 0, 50, 21, 0, 0, 7);
  g.fillStyle = "#e2d8ee";
  g.fill();
  g.restore();
  // hand and lantern (always hangs straight down)
  dot(hand[0], hand[1] + 4, 28, "#6e3d28");
  g.save();
  g.translate(hand[0], hand[1] + 4);
  g.rotate(Math.sin(t * 3) * 0.03);
  g.strokeStyle = "#241a3c";
  g.lineWidth = 4;
  g.beginPath();
  g.arc(0, 18, 20, Math.PI * 1.18, Math.PI * 1.82);
  g.stroke();
  poly(
    [
      [-24, 29],
      [24, 29],
      [20, 40],
      [-20, 40],
    ],
    "#201836"
  );
  g.fillStyle = "#201836";
  g.beginPath();
  g.roundRect(-23, 39, 46, 60, 6);
  g.fill();
  g.fillStyle = lg(0, 43, 0, 95, [0, "#ffe58f"], [1, "#ffd36a"]);
  g.beginPath();
  g.roundRect(-18, 43, 36, 52, 3);
  g.fill();
  g.fillStyle = "#201836";
  g.fillRect(-2, 42, 4, 54);
  poly(
    [
      [-20, 97],
      [20, 97],
      [25, 109],
      [-25, 109],
    ],
    "#201836"
  );
  g.restore();
  // head: white hair, collar and beard (local units are half-size)
  g.translate(560, 1160);
  g.scale(0.5, 0.5);
  shape(
    "M388 298 C430 170 520 68 650 66 C820 66 958 250 958 440 L905 452 C890 320 800 262 640 260 Q500 262 388 298Z",
    "#811a28"
  );
  shape("M388 298 C430 170 520 68 650 66 Q500 120 432 290Z", "#a94f36");
  g.save();
  g.filter = `blur(${1.6 * K}px)`;
  shape(
    "M375 318 Q500 258 640 256 C800 258 898 320 908 452 L885 498 Q820 470 745 463 L858 490 Q892 555 825 608 L540 580 L486 850 Q350 760 322 612 L270 628 Q205 560 262 502 Q340 495 365 440 L385 398Z",
    lg(240, 0, 900, 0, [0, "#f8f1e4"], [0.32, "#ece6f6"], [0.6, "#d3cbee"], [1, "#b7addc"])
  );
  dot(950, 492, 57, "#bdb3e0");
  shape("M383 398 Q376 372 392 372 L566 348 Q566 395 526 426 L503 388 Q440 400 383 398Z", "#c98058");
  dot(371, 368, 19, "#d78a63");
  shape("M296 462 Q318 402 415 396 Q420 420 380 436 Q330 446 296 462Z", "#fdf4e2");
  g.strokeStyle = "rgba(166,155,212,.85)";
  g.lineWidth = 7;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(374, 520);
  g.quadraticCurveTo(398, 660, 460, 762);
  g.moveTo(424, 498);
  g.quadraticCurveTo(450, 630, 500, 716);
  g.stroke();
  g.restore();
  g.restore();
}

/* ---------- firework, sparkles, snow ---------- */
function firework(t) {
  if (t < 6.78 || t > 8.7) return;
  const X = 246,
    Y = 694,
    q = out3(prog(t, 6.78, 7.36));
  const at = (k) => [lerp(388, X, Math.pow(k, 0.75)) + Math.sin(k * 19) * 6, lerp(1250, Y, k)];
  if (t < 7.42) {
    for (let i = 0; i < 34; i++) {
      const k = clamp(q - i * 0.0125 * (1.25 - q * 0.5)),
        [x, y] = at(k);
      g.globalAlpha = (1 - i / 34) * 0.85;
      dot(x, y + i * 1.2, 3.4 - (i / 34) * 2.2, "#ffd58a");
    }
    g.globalAlpha = 1;
    const [x, y] = at(q);
    glow(x, y, 36, 36, [0, "rgba(255,190,90,.95)"], [1, "rgba(255,150,80,0)"]);
    dot(x, y, 6, "#fff0c0");
  }
  if (t > 7.36) {
    const p = prog(t, 7.36, 8.6),
      e = out3(p),
      r = rng(21),
      f = 1 - p;
    glow(
      X,
      Y,
      60 + 150 * e,
      60 + 150 * e,
      [0, `rgba(255,180,95,${0.8 * f})`],
      [0.5, `rgba(235,140,120,${0.28 * f})`],
      [1, "rgba(230,130,130,0)"]
    );
    const col = ["#ffd270", "#ffe3a0", "#f5a3c0", "#ffc25a"];
    for (let i = 0; i < 84; i++) {
      const a = r() * 6.283,
        d = (95 + Math.pow(r(), 1.6) * 150) * e;
      g.globalAlpha = clamp(f * 1.35) * (0.55 + 0.45 * Math.sin(t * 22 + i));
      dot(X + Math.cos(a) * d, Y + Math.sin(a) * d + 60 * p * p, 2.6 + r() * 3.4, col[i % 4]);
    }
    g.globalAlpha = 1;
  }
}
const SPARK = (() => {
  const r = rng(44);
  return Array.from({ length: 34 }, () => {
    const a = r() * 6.283,
      d = Math.sqrt(0.12 + 0.88 * r());
    return {
      x: 540 + Math.cos(a) * d * 415,
      y: 1665 + Math.sin(a) * d * 155,
      r: 9 + r() * 8,
      t: 6.95 + r() * 0.7,
      s: r() * 6,
      w: r() < 0.32,
    };
  });
})();
function sparkles(t) {
  const o = 1 - prog(t, 8.25, 8.6);
  if (t < 6.9 || o <= 0) return;
  for (const s of SPARK) {
    const p = out3(prog(t, s.t, s.t + 0.35));
    if (!p) continue;
    g.globalAlpha = o * p * (0.6 + 0.4 * Math.sin(t * 5 + s.s));
    star4(s.x, s.y - (t - s.t) * 9, s.r * p, s.w ? "#fff" : CONFIG.gold, Math.sin(t + s.s) * 0.25);
  }
  g.globalAlpha = 1;
}
const FLAKES = (() => {
  const r = rng(99);
  return Array.from({ length: 170 }, (_, i) => {
    const z = i < 105 ? 0 : i < 150 ? 1 : 2;
    return {
      x: r() * W,
      y: r() * (H + 40),
      r: [1 + r() * 1.3, 3 + r() * 1.9, 5.2 + r() * 1.6][z],
      v: [38, 78, 125][z] * (0.8 + r() * 0.4),
      a: [0.75, 0.8, 0.62][z] * (0.75 + r() * 0.25),
      s: r() * 6,
      d: 6 + r() * 16,
    };
  });
})();
function snow(t) {
  for (const f of FLAKES) {
    const y = ((f.y + f.v * t) % (H + 40)) - 20,
      x = (((f.x + Math.sin(t * 0.9 + f.s) * f.d - t * 9) % W) + W) % W;
    g.globalAlpha = f.a;
    dot(x, y, f.r, "#eee8ff");
  }
  g.globalAlpha = 1;
}

/* ---------- text ---------- */
const HEAD = () => `"${CONFIG.headlineFont}"`,
  SEC = () => `"${CONFIG.secondaryFont}"`;
function parse(str) {
  return str.split("|").map((line) => {
    const w = [];
    let on = false;
    for (const raw of line.trim().split(/\s+/)) {
      if (raw.startsWith("*")) on = true;
      w.push({ s: raw.replace(/\*/g, ""), acc: on });
      if (/\*[^\w*]*$/.test(raw) && raw.length > 1) on = false;
    }
    return w;
  });
}
/* o: size, lh, y, font(word)->css with SIZE, color(word), t0, step, gap, out:[a,b], x, align, track, alpha, bold */
function words(t, str, o) {
  const fade = o.out ? 1 - prog(t, ...o.out) : 1;
  if (!str || t < o.t0 || fade <= 0) return;
  const lines = parse(str);
  const fontOf = (w, z) => o.font(w).replace("SIZE", (z * ((w.acc && o.accSize) || 1)).toFixed(2) + "px");
  g.save();
  g.textBaseline = "alphabetic";
  let z = o.size;
  const trk = (q) => ((o.track || 0) * q) / o.size;
  const measure = (z) =>
    lines.map((l) => {
      let x = 0;
      g.letterSpacing = trk(z) + "px";
      const m = l.map((w) => {
        g.font = fontOf(w, z);
        const wd = g.measureText(w.s).width,
          sp = g.measureText(" ").width;
        const q = { x, wd };
        x += wd + sp;
        q.end = q.x + wd;
        return q;
      });
      return { m, w: m.at(-1).end - trk(z) };
    });
  let ms = measure(z);
  const wide = Math.max(...ms.map((m) => m.w)),
    max = o.max || 920;
  if (wide > max) {
    z *= max / wide;
    ms = measure(z);
  }
  let n = 0;
  lines.forEach((l, i) => {
    const x0 = o.align === "left" ? o.x : 540 - ms[i].w / 2;
    l.forEach((w, j) => {
      const s = o.t0 + (o.step || 0) * n + (o.gap || 0) * i;
      n++;
      const p = out3(prog(t, s, s + (o.dur || 0.62)));
      if (p <= 0) return;
      g.save();
      g.globalAlpha = p * fade * (o.alpha || 1);
      g.font = fontOf(w, z);
      const c = o.color(w);
      if (p < 0.985) g.filter = `blur(${(K * (1 - p) * (o.blur ?? 13)).toFixed(2)}px)`;
      if (!o.flat) {
        g.shadowColor = "rgba(22,14,56,.5)";
        g.shadowBlur = 16 * K;
        g.shadowOffsetY = 3 * K;
      }
      const x = x0 + ms[i].m[j].x - (o.slide || 0) * (1 - p),
        y = o.y + o.lh * i + (1 - p) * (o.rise ?? 24);
      g.fillStyle = c;
      g.fillText(w.s, x, y);
      if (o.bold) {
        g.shadowColor = "transparent";
        g.strokeStyle = c;
        g.lineWidth = o.bold;
        g.strokeText(w.s, x, y);
      }
      g.restore();
    });
  });
  g.restore();
}
const headFont = (w) =>
  w.acc ? `italic 500 SIZE ${SEC()}, Georgia, serif` : `${CONFIG.headlineWeight} SIZE ${HEAD()}, Georgia, serif`;
const headCol = (w) => (w.acc ? CONFIG.light : CONFIG.gold);
const it = (wt) => () => `italic ${wt} SIZE ${SEC()}, Georgia, serif`,
  ro = (wt) => () => `${wt} SIZE ${SEC()}, Georgia, serif`;
const light = () => CONFIG.light,
  pale = () => (CONFIG.light === "#ffffff" ? "#e9e2fb" : CONFIG.light),
  soft = () => "#ddd4f7";

function sceneText(t) {
  const C = CONFIG;
  words(t, C.opening.small, {
    size: 51.5,
    y: 238,
    lh: 56,
    font: it(500),
    color: pale,
    t0: 0.25,
    dur: 0.35,
    out: [2.6, 2.95],
    blur: 0,
    rise: 0,
  });
  words(t, C.opening.headline, {
    size: 104,
    accSize: 1,
    y: 362,
    lh: 109,
    ...C.opening.fit,
    font: headFont,
    color: headCol,
    t0: C.opening.fit ? 0.45 : 0.56,
    step: C.opening.fit?.step ?? 0.08,
    gap: C.opening.fit ? 0 : 0.05,
    out: [2.6, 2.95],
  });
  words(t, C.hero.small, {
    size: 51.5,
    y: 228,
    lh: 56,
    font: it(500),
    color: pale,
    t0: 3.27,
    dur: 0.35,
    out: [5.74, 6.05],
    blur: 0,
    rise: 0,
  });
  words(t, C.hero.headline, {
    size: 176,
    y: 400,
    lh: 150,
    ...C.hero.fit,
    font: headFont,
    color: headCol,
    t0: 3.45,
    step: C.hero.fit?.step ?? 0.08,
    out: [5.74, 6.05],
  });
  C.hero.points &&
    C.hero.points.split("|").forEach((s, i) => {
      const t0 = 4.6 + i * 0.4,
        p = out3(prog(t, t0, t0 + 0.4)),
        o = 1 - prog(t, 5.74, 6.05);
      if (!p || !o) return;
      g.save();
      g.globalAlpha = p * o;
      if (p < 0.98) g.filter = `blur(${K * (1 - p) * 6}px)`;
      star4(101 - 18 * (1 - p), 1485 + i * 94, 21, C.gold);
      g.restore();
      words(t, s, {
        size: 58,
        y: 1503 + i * 94,
        lh: 60,
        font: it(500),
        color: light,
        t0,
        dur: 0.4,
        out: [5.74, 6.05],
        x: 145,
        align: "left",
        slide: 18,
        rise: 0,
        blur: 6,
        max: 440,
      });
    });
  const sh = prog(t, 6.68, 7.05) * (1 - prog(t, 8.25, 8.6));
  if (sh && C.wish.sub)
    glow(
      540,
      1660,
      520,
      215,
      [0, `rgba(34,22,78,${0.86 * sh})`],
      [0.55, `rgba(34,22,78,${0.66 * sh})`],
      [1, "rgba(34,22,78,0)"]
    );
  words(t, C.wish.headline, {
    size: 104,
    y: 281,
    lh: 109.5,
    ...C.wish.fit,
    font: headFont,
    color: headCol,
    t0: 6.15,
    step: C.wish.fit?.step ?? 0.09,
    gap: C.wish.fit ? 0 : 0.03,
    out: [8.25, 8.58],
  });
  sparkles(t);
  words(t, C.wish.sub, {
    size: 78.5,
    y: 1617,
    lh: 89,
    font: it(600),
    color: (w) => (w.acc ? C.gold : C.light),
    t0: 6.78,
    step: 0.085,
    gap: 0.03,
    out: [8.25, 8.58],
    bold: 1.6,
  });
}

let logoImg = null,
  logoDark = false;
function endCard(t) {
  const C = CONFIG,
    k = prog(t, 8.55, 9.25);
  if (!k) return;
  g.globalAlpha = k * (2 - k);
  g.fillStyle = lg(
    0,
    0,
    0,
    H,
    [0, "rgba(15,10,40,.93)"],
    [0.3, "rgba(22,16,54,.9)"],
    [0.62, "rgba(33,26,66,.87)"],
    [0.8, "rgba(24,18,50,.89)"],
    [1, "rgba(14,10,36,.94)"]
  );
  g.fillRect(0, 0, W, H);
  g.globalAlpha = 1;
  const a = out3(prog(t, 8.72, 9.2));
  if (a) {
    g.save();
    g.globalAlpha = a;
    g.translate(540, 412 + 10 * (1 - a));
    if (logoImg) {
      const s = Math.min(380 / logoImg.width, 158 / logoImg.height) * (logoDark ? 0.84 : 1);
      if (logoDark) {
        g.fillStyle = "#fff";
        g.beginPath();
        g.roundRect(
          (-logoImg.width * s) / 2 - 28,
          (-logoImg.height * s) / 2 - 18,
          logoImg.width * s + 56,
          logoImg.height * s + 36,
          20
        );
        g.fill();
      }
      g.drawImage(logoImg, (-logoImg.width * s) / 2, (-logoImg.height * s) / 2, logoImg.width * s, logoImg.height * s);
    } else {
      g.strokeStyle = "rgba(255,255,255,.55)";
      g.lineWidth = 2;
      g.setLineDash([10, 8]);
      g.beginPath();
      g.roundRect(-160, -70, 320, 140, 14);
      g.stroke();
      g.fillStyle = "#fff";
      g.font = '600 40px "Segoe UI",sans-serif';
      g.textAlign = "center";
      g.fillText("Your logo", 0, 14);
    }
    g.restore();
  }
  const l = out3(prog(t, 9.02, 9.6)) * 110;
  if (l) {
    g.fillStyle = lg(540 - l, 0, 540 + l, 0, [0, C.gold + "00"], [0.5, C.gold], [1, C.gold + "00"]);
    g.fillRect(540 - l, 540, l * 2, 2);
  }
  words(t, C.end.headline, { size: 156, y: 752, lh: 157, font: headFont, color: headCol, t0: 8.98, step: 0.16 });
  words(t, C.end.sub, { size: 72.5, y: 1028, lh: 76, font: it(500), color: light, t0: 9.66, step: 0.08 });
  words(t, C.end.message, {
    size: 46,
    y: 1159,
    lh: 64,
    font: ro(500),
    color: soft,
    t0: 10.15,
    dur: 0.4,
    blur: 0,
    rise: 10,
    flat: 1,
  });
  const b = out3(prog(t, 10.52, 10.92));
  if (b && C.end.website) {
    g.save();
    g.globalAlpha = b;
    g.font = `600 44px ${SEC()}, Georgia, serif`;
    g.letterSpacing = "3px";
    let w = g.measureText(C.end.website).width - 3,
      q = Math.min(1, 780 / w);
    g.translate(540, 1469);
    g.scale(q * (0.96 + 0.04 * b), q * (0.96 + 0.04 * b));
    g.strokeStyle = g.fillStyle = C.gold;
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(-w / 2 - 54, -48, w + 108, 96, 48);
    g.stroke();
    g.fillText(C.end.website, -w / 2, 14);
    g.restore();
  }
  words(t, C.end.signoff.toUpperCase(), {
    size: 32,
    y: 1618,
    lh: 40,
    font: ro(600),
    color: () => "#b9add9",
    t0: 10.8,
    dur: 0.5,
    blur: 0,
    rise: 0,
    track: 7.6,
    flat: 1,
    max: 900,
  });
}

/* ---------- one frame at time t: the whole video is a pure function of t ---------- */
function render(t, target) {
  g = target;
  K = target.canvas.width / W;
  g.setTransform(K, 0, 0, K, 0, 0);
  g.globalAlpha = 1;
  g.filter = "none";
  const c = camera(t);
  sky(c);
  moon(c);
  sleigh(t);
  mountains(c);
  layer(c, c.fl, 1678, () => {
    forest();
    ground();
    lodge(t);
    tree(t);
  });
  firework(t);
  santa(t);
  sceneText(t);
  snow(t);
  endCard(t);
  drawGrain();
}

/* ---------- fonts, logo, music ---------- */
/** Waits for the fonts, including the parts needed for the characters in `text`. */
export async function loadFonts({ headline, secondary }, text = "") {
  BASE.headlineFont = headline;
  BASE.secondaryFont = secondary;
  fits.clear();
  const sample = "Aa&’…0" + text;
  await Promise.all(
    [
      document.fonts.load(`400 40px "${headline}"`, sample),
      ...["500", "600", "italic 500", "italic 600"].map((style) =>
        document.fonts.load(`${style} 40px "${secondary}"`, sample)
      ),
    ].map((p) => p.catch(() => []))
  );
}

function isDark(i) {
  const c = document.createElement("canvas");
  c.width = c.height = 60;
  const q = c.getContext("2d");
  q.drawImage(i, 0, 0, 60, 60);
  const d = q.getImageData(0, 0, 60, 60).data;
  let n = 0,
    k = 0;
  for (let j = 0; j < d.length; j += 4)
    if (d[j + 3] > 120) {
      n++;
      if (0.3 * d[j] + 0.59 * d[j + 1] + 0.11 * d[j + 2] < 85) k++;
    }
  return n > 0 && k / n > 0.3 && n < 3500;
}

/** Uses an image (data URL) as the logo. Resolves to false when it can't be opened. */
export async function setLogo(src) {
  const image = new Image();
  image.src = src;
  try {
    await image.decode();
  } catch {
    return false;
  }
  // An SVG without its own size.
  if (!image.width) {
    image.width = 800;
    image.height = 400;
  }
  logoDark = isDark(image);
  logoImg = image;
  return true;
}

/** The current logo as a PNG no larger than `max` pixels, to send with the form. */
export async function logoFile(max = 640, limit = 500000) {
  const scale = Math.min(1, max / Math.max(logoImg.width, logoImg.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(logoImg.width * scale));
  canvas.height = Math.max(1, Math.round(logoImg.height * scale));
  canvas.getContext("2d").drawImage(logoImg, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((done) => canvas.toBlob(done, "image/png"));
  return blob && blob.size > limit && max > 160 ? logoFile(max / 2, limit) : blob;
}

let audioBuf = null;
async function loadMusic() {
  if (audioBuf) return;
  try {
    const raw = await (await fetch("/audio/christmas-gift.m4a")).arrayBuffer();
    audioBuf = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(raw);
  } catch (error) {
    console.warn("The music could not be loaded; the video will be silent.", error);
  }
}

/* ---------- MP4 export: frame-exact, H.264 + AAC ---------- */
async function videoConfig(width, height, bitrate) {
  if (!window.VideoEncoder) return null;
  const codecs = width > 720 ? ["avc1.640032", "avc1.640028"] : ["avc1.64001f", "avc1.4d401f", "avc1.42001f"];
  for (const codec of codecs) {
    const config = { codec, width, height, bitrate, framerate: FPS, avc: { format: "avc" } };
    try {
      if ((await VideoEncoder.isConfigSupported(config)).supported) return config;
    } catch {
      /* try the next one */
    }
  }
  return null;
}

/**
 * Makes the MP4. Resolves to { blob, silent }, or to null when this browser has no
 * H.264 encoder. `width` is 720 or 1080; the height follows (9:16).
 */
export async function makeVideo(details, { width = 1080, bitrate = 12e6, onProgress = () => {} } = {}) {
  const height = (width * 16) / 9,
    config = await videoConfig(width, height, bitrate);
  if (!config) return null;
  await loadMusic();
  const V = [],
    A = [];
  let avcC, asc, err;
  const fail = (e) => {
    err = e;
  };
  const take = (list, c, key) => {
    const d = new Uint8Array(c.byteLength);
    c.copyTo(d);
    list.push({ d, key });
  };
  const encoder = new VideoEncoder({
    output: (c, m) => {
      if (m?.decoderConfig?.description) avcC = new Uint8Array(m.decoderConfig.description);
      take(V, c, c.type === "key");
    },
    error: fail,
  });
  encoder.configure(config);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  for (let i = 0; i < DUR * FPS; i++) {
    draw(context, i / FPS, details);
    const frame = new VideoFrame(canvas, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
    encoder.encode(frame, { keyFrame: i % 60 === 0 });
    frame.close();
    if (err) throw err;
    while (encoder.encodeQueueSize > 6 && !err) await new Promise((r) => setTimeout(r, 4));
    if (i % 6 === 0) {
      onProgress(i / (DUR * FPS));
      await new Promise((r) => setTimeout(r));
    }
  }
  await encoder.flush();
  if (err || !avcC) throw err ?? Error("The encoder returned no video.");
  encoder.close();

  const audio = { codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: AUDIO_BITRATE };
  let silent = !audioBuf || !window.AudioEncoder;
  if (!silent) silent = !(await AudioEncoder.isConfigSupported(audio).catch(() => ({ supported: false }))).supported;
  if (!silent) {
    const ae = new AudioEncoder({
      output: (c, m) => {
        if (m?.decoderConfig?.description) asc = new Uint8Array(m.decoderConfig.description);
        take(A, c, true);
      },
      error: fail,
    });
    ae.configure(audio);
    const N = 48000 * DUR,
      left = audioBuf.getChannelData(0),
      right = audioBuf.getChannelData(audioBuf.numberOfChannels > 1 ? 1 : 0),
      cut = left.length > N + 4800;
    for (let p = 0; p < N; p += 4800) {
      const b = new Float32Array(9600);
      // Fade the last second when the track is longer than the video.
      for (let j = 0; j < 4800; j++) {
        const f = cut ? clamp((N - p - j) / 48000) : 1;
        b[j] = (left[p + j] || 0) * f;
        b[4800 + j] = (right[p + j] || 0) * f;
      }
      const d = new AudioData({
        format: "f32-planar",
        sampleRate: 48000,
        numberOfFrames: 4800,
        numberOfChannels: 2,
        timestamp: Math.round((p / 48000) * 1e6),
        data: b,
      });
      ae.encode(d);
      d.close();
    }
    await ae.flush();
    if (err) throw err;
    ae.close();
    if (!asc) {
      A.length = 0;
      silent = true;
    }
  }
  onProgress(1);
  return { blob: mux(V, A, avcC, asc, width, height), silent };
}

// Packs the encoded video and audio into one MP4 file.
function mux(V, A, avcC, asc, W, H) {
  const cat = (a) => {
    let n = 0;
    for (const x of a) n += x.length;
    const o = new Uint8Array(n);
    n = 0;
    for (const x of a) {
      o.set(x, n);
      n += x.length;
    }
    return o;
  };
  const u32 = (...v) => {
      const o = new Uint8Array(v.length * 4),
        d = new DataView(o.buffer);
      v.forEach((x, i) => d.setUint32(i * 4, x));
      return o;
    },
    u16 = (...v) => {
      const o = new Uint8Array(v.length * 2),
        d = new DataView(o.buffer);
      v.forEach((x, i) => d.setUint16(i * 2, x));
      return o;
    },
    str = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
  const box = (n, ...p) => {
      const b = cat(p);
      return cat([u32(b.length + 8), str(n), b]);
    },
    full = (n, f, ...p) => box(n, u32(f), ...p),
    z = (n) => new Uint8Array(n);
  const ftyp = box("ftyp", str("isom"), u32(512), str("isomiso2avc1mp41")),
    parts = [],
    mk = () => ({ off: [], cnt: [] }),
    vo = mk(),
    ao = mk();
  let pos = ftyp.length + 8,
    vi = 0,
    ai = 0;
  const put = (L, i, n, o) => {
    const s = L.slice(i, i + n);
    if (!s.length) return i;
    o.off.push(pos);
    o.cnt.push(s.length);
    for (const x of s) {
      parts.push(x.d);
      pos += x.d.length;
    }
    return i + s.length;
  };
  while (vi < V.length || ai < A.length) {
    vi = put(V, vi, 15, vo);
    ai = put(A, ai, vi >= V.length ? 1e9 : 24, ao);
  }
  const mat = u32(65536, 0, 0, 0, 65536, 0, 0, 0, 0x40000000),
    ms = DUR * 1000;
  const stbl = (entry, L, o, delta, sync) => {
    const runs = [];
    o.cnt.forEach((n, i) => {
      if (!i || n !== o.cnt[i - 1]) runs.push(i + 1, n, 1);
    });
    return box(
      "stbl",
      full("stsd", 0, u32(1), entry),
      full("stts", 0, u32(1, L.length, delta)),
      ...(sync ? [full("stss", 0, u32(sync.length, ...sync))] : []),
      full("stsc", 0, u32(runs.length / 3, ...runs)),
      full("stsz", 0, u32(0, L.length, ...L.map((x) => x.d.length))),
      full("stco", 0, u32(o.off.length, ...o.off))
    );
  };
  const trak = (id, vid, scale, dur, st) =>
    box(
      "trak",
      full(
        "tkhd",
        3,
        u32(0, 0, id, 0, ms, 0, 0),
        u16(0, 0, vid ? 0 : 256, 0),
        mat,
        u32(vid ? W << 16 : 0, vid ? H * 65536 : 0)
      ),
      box(
        "mdia",
        full("mdhd", 0, u32(0, 0, scale, dur), u16(0x55c4, 0)),
        full("hdlr", 0, u32(0), str(vid ? "vide" : "soun"), z(12), str(vid ? "Video\0" : "Sound\0")),
        box(
          "minf",
          vid ? full("vmhd", 1, z(8)) : full("smhd", 0, z(4)),
          box("dinf", full("dref", 0, u32(1), full("url ", 1))),
          st
        )
      )
    );
  const avc1 = box(
    "avc1",
    z(6),
    u16(1),
    z(16),
    u16(W, H),
    u32(0x480000, 0x480000, 0),
    u16(1),
    z(32),
    u16(24, 0xffff),
    box("avcC", avcC)
  );
  const traks = [
    trak(
      1,
      true,
      15360,
      V.length * 512,
      stbl(
        avc1,
        V,
        vo,
        512,
        V.flatMap((x, i) => (x.key ? [i + 1] : []))
      )
    ),
  ];
  if (A.length) {
    const d = (t, ...p) => {
      const b = cat(p);
      return cat([Uint8Array.of(t, b.length), b]);
    };
    const es = full(
      "esds",
      0,
      d(
        3,
        u16(2),
        z(1),
        d(4, Uint8Array.of(0x40, 0x15, 0, 0, 0), u32(AUDIO_BITRATE, AUDIO_BITRATE), d(5, asc)),
        d(6, Uint8Array.of(2))
      )
    );
    const mp4a = box("mp4a", z(6), u16(1), z(8), u16(2, 16, 0, 0), u32(48000 * 65536), es);
    traks.push(trak(2, false, 48000, A.length * 1024, stbl(mp4a, A, ao, 1024)));
  }
  const moov = box(
    "moov",
    full("mvhd", 0, u32(0, 0, 1000, ms, 65536), u16(256, 0), z(8), mat, z(24), u32(3)),
    ...traks
  );
  return new Blob([ftyp, u32(pos - ftyp.length), str("mdat"), ...parts, moov], { type: "video/mp4" });
}

/* ---------- the visitor's details -> what each scene says ---------- */
export const cleanSite = (value) =>
  value
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");

function apply({ template, company, website, brief }) {
  const picked = TEMPLATES.find((x) => x.id === template) ?? TEMPLATES[0],
    own = picked.text;
  CONFIG = structuredClone(BASE);
  for (const key in own) CONFIG[key] = { ...CONFIG[key], ...own[key] };
  THEME = picked.theme;
  const name = company.trim().replace(/[|*]/g, "") || "Your company",
    site = cleanSite(website);
  if (site) CONFIG.end.website = site;
  CONFIG.end.sub = CONFIG.end.sub.replace("{company}", name);
  const { parts } = placeBrief(brief),
    n = parts.length;
  if (n) CONFIG.opening = { small: CONFIG.opening.small, ...fitText(parts[0], 284, 300, 1) };
  // Santa's scene: the middle of a longer message, otherwise the company name.
  CONFIG.hero =
    n > 2
      ? { small: "", ...fitText(parts[1], 190, 225, 0.8, 120) }
      : { small: CONFIG.hero.small, ...fitText(name, 258, 170, 0.4, 150, false) };
  if (n > 1) CONFIG.wish = { ...fitText(parts[n - 1], 203, 300, 0.85), sub: CONFIG.wish.sub };
}

/** Draws the video at `t` seconds onto a 9:16 canvas. */
export function draw(context, t, details) {
  apply(details);
  render(t, context);
}

/** A moment that shows the end of the message, to preview it while typing. */
export const briefMoment = (brief) => (placeBrief(brief).parts.length > 1 ? 7.9 : 2.4);

/* ---------- brief -> scenes ----------
   One idea:    opening.   Two: opening + lantern scene.   Three or more: opening + Santa + lantern scene. */
const JOIN = /[,;:]\s+|\s+(?=(?:and|but|so|while|because|which|that|with|for|across)\s)/gi;
function placeBrief(raw) {
  const s = raw.replace(/[|*]/g, " ").replace(/\s+/g, " ").trim();
  if (!s) return { parts: [] };
  const end = (x) => (/[.!?…]["'”’)]*$/.test(x) ? x : x.replace(/[,;:\s–-]+$/, "") + ".");
  let parts = s.split(/(?<=[.!?…]["'”’)]*)\s+/).filter(Boolean);
  // too many sentences: join the shortest neighbours. Long ones: split at a natural pause.
  while (parts.length > 3) {
    let k = 0;
    for (let i = 1; i < parts.length - 1; i++)
      if ((parts[i] + parts[i + 1]).length < (parts[k] + parts[k + 1]).length) k = i;
    parts.splice(k, 2, parts[k] + " " + parts[k + 1]);
  }
  while (parts.length < 3) {
    const k = parts.reduce((m, x, i) => (x.length > parts[m].length ? i : m), 0),
      x = parts[k];
    if (x.length <= (parts.length === 1 ? 60 : 72)) break;
    let at = -1;
    for (const re of [JOIN, /\s+/g]) {
      for (const m of x.matchAll(re)) {
        const q = m.index + m[0].length;
        if (
          q > x.length * 0.3 &&
          q < x.length * 0.72 &&
          (at < 0 || Math.abs(q - x.length / 2) < Math.abs(at - x.length / 2))
        )
          at = q;
      }
      if (at > 0) break;
    }
    if (at < 0) break;
    parts.splice(
      k,
      1,
      x
        .slice(0, at)
        .trim()
        .replace(/[,;:]$/, "") + "…",
      x.slice(at).trim()
    );
  }
  return { parts: parts.map(end) };
}
const fits = new Map();
// chooses the line breaks that allow the largest type inside a 920 px wide box
function fitText(text, top, height, spread, big = 104, accent = true) {
  const key = top + text;
  if (fits.has(key)) return fits.get(key);
  const q = document.createElement("canvas").getContext("2d");
  q.font = CONFIG.headlineWeight + ' 100px "' + CONFIG.headlineFont + '", Georgia, serif';
  const ws = text.split(" "),
    wd = (x) => q.measureText(x).width / 100;
  let best = null;
  const wrap = (max) => {
    const L = [];
    let c = "";
    for (const x of ws) {
      const y = c ? c + " " + x : x;
      if (c && wd(y) > max) {
        L.push(c);
        c = x;
      } else c = y;
    }
    L.push(c);
    return L;
  };
  for (let n = 1; n <= Math.min(7, ws.length); n++) {
    let lo = Math.max(...ws.map(wd)),
      hi = wd(text);
    for (let k = 0; k < 14; k++) {
      const m = (lo + hi) / 2;
      if (wrap(m).length <= n) hi = m;
      else lo = m;
    }
    const lines = wrap(hi + 0.001),
      size = Math.min(big, 920 / Math.max(...lines.map(wd)), height / (1.05 * lines.length));
    if (!best || size > best.size + 0.5) best = { size, lines };
  }
  const { size, lines } = best,
    lh = size * 1.05,
    L = [...lines];
  if (accent && ws.length > 2) L[L.length - 1] = L.at(-1).replace(/(\S+)$/, "*$1*");
  const r = {
    headline: L.join("|"),
    fit: { size, lh, y: top + (height - lh * lines.length) / 2 + size * 0.8, step: Math.min(0.08, spread / ws.length) },
  };
  if (fits.size > 300) fits.clear();
  fits.set(key, r);
  return r;
}
