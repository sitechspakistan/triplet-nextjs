// Video engine of /free-christmas-present: an animated SVG of a snowy house, ported from
// the original design. mp4.js turns its frames into the video.
import { PRESENTS } from "@/data/free-christmas-present";
import FONT from "./caprasimo";
import { encodeVideo, loadMusic } from "@/lib/mp4";

/** Length in seconds, and the moment that shows the greeting with the company name. */
export const DURATION = 20.4;
export const STILL = DURATION - 1.5;

/* ---------- drawing (compact on purpose: this is artwork, not logic) ---------- */
const mixc = (a, b, q) =>
  "#" +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.substr(i, 2), 16) * (1 - q) + parseInt(b.substr(i, 2), 16) * q)
        .toString(16)
        .padStart(2, "0")
    )
    .join("");
function palette(t) {
  const w = "#FFFFFF",
    k = "#000000";
  return {
    ...t,
    dk: "#2C1B17",
    roof: mixc(t.pine, k, 0.18),
    redL: mixc(t.red, w, 0.24),
    skyD: mixc(t.sky, k, 0.16),
    skyL: mixc(t.sky, w, 0.34),
    yelL: mixc(t.yel, w, 0.34),
    grn2: mixc(t.grn, k, 0.08),
    grnL: mixc(t.grn, w, 0.2),
    sageD: mixc(t.sage, k, 0.15),
    sageL: mixc(t.sage, w, 0.4),
    brick: mixc(t.yel, t.yelD, 0.4),
    marD: mixc(t.mar, k, 0.18),
    fold: mixc(t.cream, t.bg2, 0.5),
    wall: mixc(t.bg, t.bg2, 0.55),
    snow2: mixc(t.cream, t.bg2, 0.25),
  };
}
// ---------- artwork and motion ----------
function makeStage(K, NAME, full, font = full) {
  const esc = (v) =>
    String(v).replace(/[&<>"]/g, (x) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[x]);
  const BEAT = 0.6,
    BEATS = 34;
  const S = { a: "#9A5746", b: "#C98862", c: "#F0B992", d: "#6E3D30", e: "#E2A27C" };
  let sd = 7;
  const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
    RR = (a, b) => a + (b - a) * R();
  let defs = "";
  let uid = 0;
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`,
    c = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,
    ln = (d, s, w = 4, x = "") =>
      `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const rc = (x, y, w, h, f, r = 6, e = "") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
  const g = (id, s, e = "") => `<g ${id ? `id="${id}"` : ""} ${e}>${s}</g>`,
    at = (x, y, s, k = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
  const cx2 = document.createElement("canvas").getContext("2d");
  const fit = (t, w, mx) => {
    cx2.font = "100px Caprasimo";
    return Math.min(mx, (w / cx2.measureText(t).width) * 100);
  };
  const T = (x, y, t, w, mx, f, e = "") =>
    `<text x="${x}" y="${y}" font-family="Caprasimo" font-size="${fit(t, w, mx).toFixed(1)}" fill="${f}" text-anchor="middle" ${e}>${esc(t)}</text>`;

  // ---------- people (head is 80 wide, centred on 0,0) ----------
  function hat(col = K.red, line = K.redD) {
    return (
      p("M-42,-34 C-42,-84 -8,-108 26,-96 C60,-84 74,-52 72,-18 L52,-14 C54,-34 48,-44 40,-46Z", col) +
      ln("M10,-88 C34,-84 50,-64 56,-40", line, 3) +
      ln("M-42,-32 C-18,-46 18,-46 43,-32", K.cream, 23) +
      ln("M-34,-32 C-26,-36 -20,-38 -14,-39 M8,-40 C16,-39 22,-38 28,-35", K.fold, 2.5) +
      c(66, -6, 17, K.cream) +
      ln("M58,-4 q4,8 12,7", K.fold, 2.5)
    );
  }
  function head(o) {
    const h = o.hc || K.dk,
      s = o.s;
    let back = "",
      mid = "",
      front = "";
    if (o.h === "curly") {
      for (let i = 0; i < 17; i++) {
        const a = Math.PI * (1.0 + (i / 16) * 1.0) + (i % 2 ? 0.02 : 0),
          r = 54 + (i % 3) * 4;
        back += c(Math.cos(a) * r, Math.sin(a) * r * 0.95 + 4, 20, h);
      }
      for (const q of [-1, 1]) back += c(q * 54, 20, 21, h) + c(q * 56, 42, 18, h) + c(q * 46, 56, 15, h);
      back += c(0, -24, 48, h);
      for (let i = 0; i < 6; i++) front += c(-32 + i * 13, -37 - (i % 2) * 4, 11, h);
      back += ln("M-58,-6 q-8,6 -2,14 M50,-30 q10,2 10,12 M-30,-50 q6,-10 16,-6 M58,30 q6,6 0,12", "#6b4a40", 2.5);
    }
    if (o.h === "bob") {
      back = p("M-54,44 C-72,-78 72,-78 54,44 C38,56 24,40 0,40 C-24,40 -38,56 -54,44Z", h);
      front = p("M-43,4 C-46,-50 46,-54 43,4 C38,-18 26,-28 -4,-32 C-10,-20 -34,-16 -43,4Z", h);
    }
    if (o.h === "long") {
      back = p("M-52,104 C-66,20 -70,-66 0,-64 C70,-66 66,20 54,104 C30,116 -30,116 -52,104Z", h);
      front = p("M-43,2 C-46,-48 46,-52 43,2 C36,-10 14,-24 6,-36 C-4,-20 -36,-16 -43,2Z", h);
    }
    if (o.h === "bun") {
      back = c(4, -66, 24, h) + p("M-48,12 C-58,-68 58,-68 48,12Z", h);
      front =
        p("M-43,-2 C-44,-50 44,-52 43,-2 C36,-26 18,-34 0,-34 C-20,-34 -36,-24 -43,-2Z", h) +
        ln("M-20,-40 q18,-10 38,-2 M-8,-72 q12,-10 24,0", o.hl || "#fff", 2.5);
    }
    if (o.h === "short")
      front = p("M-44,2 C-54,-54 -12,-66 8,-60 C46,-58 52,-24 43,2 C40,-16 32,-26 12,-28 C-8,-24 -34,-28 -44,2Z", h);
    if (o.h === "fade") front = p("M-42,-8 C-44,-54 44,-54 42,-8 C38,-24 30,-30 0,-31 C-30,-30 -38,-24 -42,-8Z", h);
    if (o.h === "hijab")
      mid =
        p("M-54,4 C-62,-72 62,-72 54,4 C60,44 56,86 10,92 C-40,92 -60,46 -54,4Z", h) +
        ln("M-38,52 C-16,74 22,72 42,44 M-44,-30 C-30,-52 10,-58 30,-46", o.hl || K.cream, 2.5);
    const dark = o.s === S.a || o.s === S.d,
      lc = dark ? "#4a221a" : "#8a4634";
    const beard = o.beard
      ? p(
          "M-41,0 C-40,48 -24,64 0,64 C24,64 40,48 41,0 C36,16 26,17 17,14 C6,9 -6,9 -17,14 C-26,17 -36,16 -41,0Z",
          o.beard
        )
      : "";
    const ear = o.h === "hijab" ? "" : c(-41, 4, 9, s) + c(41, 4, 9, s);
    return (
      back +
      (o.h === "hijab"
        ? ""
        : p("M-17,30 L-19,74 C-8,84 8,84 19,74 L17,30Z", s) +
          p("M-17,48 C-6,62 8,60 17,46 L17,56 C6,68 -8,68 -18,60Z", lc, 'opacity=".35"')) +
      mid +
      ear +
      p("M-41,-8 C-42,-52 42,-52 41,-8 C42,30 24,54 0,54 C-24,54 -42,30 -41,-8Z", s) +
      beard +
      `<g class="eyes" data-s="${++uid}">${o.closed ? ln("M-23,-2 q7,-8 14,0 M9,-2 q7,-8 14,0", K.dk, 3.4) : `<ellipse cx="-16" cy="-3" rx="3.7" ry="4.9" fill="${K.dk}"/><ellipse cx="16" cy="-3" rx="3.7" ry="4.9" fill="${K.dk}"/>`}</g>` +
      ln("M-24,-15 q8,-6 15,-2 M9,-17 q8,-4 15,2", o.bc || (o.h === "hijab" ? K.dk : h), 3) +
      ln("M1,-2 C4,8 7,11 0,13", lc, 2.8) +
      c(-26, 14, 8, "#F8513D", 'opacity=".32"') +
      c(26, 14, 8, "#F8513D", 'opacity=".32"') +
      `<g class="mouth">${o.m === "line" ? ln("M-13,25 Q0,37 13,25", lc, 3.2) : p("M-16,22 Q0,27 16,22 Q12,41 0,41 Q-12,41 -16,22Z", "#7D362F") + p("M-13,23.5 Q0,27.5 13,23.5 Q12,31 0,31 Q-12,31 -13,23.5Z", K.cream)}</g>` +
      front +
      (o.gl
        ? `<g fill="none" stroke="${o.gl}" stroke-width="3.4"><circle cx="-17" cy="-2" r="13"/><circle cx="17" cy="-2" r="13"/><path d="M-4,-4 q4,-3 8,0"/></g>`
        : "")
    );
  }
  function body(o) {
    const t = o.t,
      l = o.tl || "rgba(248,244,226,.7)";
    return (
      p("M-90,240 C-92,110 -72,80 -22,68 C-10,82 10,82 22,68 C72,80 92,110 90,240Z", t) +
      (o.h === "hijab" ? "" : ln("M-24,70 C-10,86 10,86 24,70", o.col || l, 7)) +
      ln("M-58,120 q-6,20 -5,44 M56,124 q8,16 6,40 M-20,112 q12,6 24,2", l, 2.6) +
      (o.scarf ? ln("M-28,66 C-12,84 12,84 28,66", o.scarf, 20) + p("M10,72 L34,70 L38,130 L14,132Z", o.scarf) : "")
    );
  }
  const hand = (s, l) =>
    p(
      "M-13,8 C-18,-10 -14,-24 -9,-24 C-6,-24 -6,-18 -5,-14 C-5,-28 -3,-34 1,-34 C5,-34 5,-26 5,-15 C7,-26 10,-30 13,-28 C17,-26 14,-14 13,-8 C18,-14 23,-12 21,-7 C18,2 12,14 4,16 C-4,17 -10,14 -13,8Z",
      s
    ) + ln("M-4,4 q6,4 10,0", l || "#0003", 2);
  const wave = (o, side = 1) =>
    `<g transform="translate(${side * 50} 118) scale(${side * 0.82} .82)"><g class="wave">${ln("M0,20 L14,-52", o.t, 34)}${ln("M2,-40 L26,-37", o.col || K.cream, 9)}<g transform="translate(16,-70) rotate(6) scale(1.05)">${hand(o.s)}</g></g></g>`;

  // ---------- objects ----------
  function gift(x, y, w, h, f, sF, tF) {
    const d = w * 0.32,
      u = h * 0.22,
      l = K.dk;
    return (
      p(`M${x},${y} h${w} v${h} h${-w}Z`, f) +
      p(`M${x + w},${y} l${d},${-u} v${h} l${-d},${u}Z`, sF) +
      p(`M${x},${y} l${d},${-u} h${w} l${-d},${u}Z`, tF) +
      ln(
        `M${x + w * 0.45},${y + h} V${y} l${d},${-u} M${x},${y + h * 0.5} h${w} l${d},${-u} M${x + d * 0.5},${y - u * 0.5} h${w}`,
        l,
        3.4
      ) +
      ln(
        `M${x + w * 0.45 + d * 0.5},${y - u * 0.5} c-40,-20 -30,-64 -12,-58 c10,6 12,40 12,58 c4,-30 20,-66 34,-56 c10,14 -14,44 -34,56`,
        l,
        3.4
      ) +
      ln(`M${x + 8},${y + 6} h${w * 0.3}`, K.cream, 2.5, 'opacity=".7"')
    );
  }
  function lights(d, n, col = K.red) {
    return (
      ln(d, K.dk, 3) +
      `<path class="bulbs" d="${d}" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round" pathLength="${n}" stroke-dasharray=".01 .99"/>`
    );
  }
  function garland(x0, x1, y, n) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) * (i + 0.5)) / n + RR(-8, 8),
        yy = y + RR(-24, 22);
      s += `<ellipse cx="${x}" cy="${yy}" rx="${RR(38, 52)}" ry="${RR(22, 29)}" fill="${i % 3 ? K.grn : K.grn2}" transform="rotate(${RR(-40, 40)} ${x} ${yy})"/>`;
    }
    for (let i = 0; i < n * 1.5; i++) {
      const x = x0 + ((x1 - x0) * (i + 0.5)) / (n * 1.5),
        yy = y + RR(-26, 14);
      s += ln(
        `M${x - 20},${yy + 14} C${x - 8},${yy - 20} ${x + 6},${yy - 16} ${x + 4},${yy + 8} C${x + 10},${yy - 12} ${x + 22},${yy - 10} ${x + 22},${yy + 6}`,
        K.dgr,
        6
      );
    }
    return s;
  }
  function tree(x, base, k) {
    let s =
      p("M-120,0 h240 l-26,170 q-94,22 -188,0Z", K.yel) +
      rc(-134, -26, 268, 50, K.yelD, 20) +
      ln("M-80,50 q70,18 150,0", K.cream, 4);
    const t = [
      [-250, 215, 250],
      [-430, 180, 240],
      [-600, 140, 220],
      [-760, 98, 190],
    ];
    for (const [y, w, h] of t) {
      s += p(
        `M0,${y - 40} C${w * 0.35},${y + h * 0.35} ${w * 0.8},${y + h * 0.6} ${w},${y + h * 0.86} q-6,34 -${w * 0.32},22 q-14,26 -${w * 0.34},12 q-${w * 0.17},30 -${w * 0.34},6 q-${w * 0.2},24 -${w * 0.36},-4 q-${w * 0.2},20 -${w * 0.3},-8 q-${w * 0.24},6 -${w * 0.34},-28 C${-w * 0.8},${y + h * 0.6} ${-w * 0.35},${y + h * 0.35} 0,${y - 40}Z`,
        y % 20 ? K.grn : K.grn2
      );
      for (let i = 0; i < 5; i++) {
        const xx = -w * 0.62 + i * w * 0.31,
          yy = y + h * (0.55 + Math.abs(i - 2) * 0.09);
        s += ln(`M${xx - w * 0.1},${yy + 20} q${w * 0.06},-52 ${w * 0.1},-8 q${w * 0.05},-42 ${w * 0.11},4`, K.dgr, 7);
      }
    }
    s += lights(
      "M-200,-90 C-60,-20 90,-60 190,-160 M-150,-270 C-40,-210 70,-250 140,-340 M-104,-450 C-30,-410 50,-440 92,-520",
      9
    );
    s += p("M0,-880 l22,46 50,7 -36,36 9,51 -45,-24 -45,24 9,-51 -36,-36 50,-7Z", K.yel);
    return at(x, base, s, k);
  }
  const fir = (x, y, k, f = K.grn, l = K.dgr) =>
    at(
      x,
      y,
      rc(-12, -10, 24, 50, K.mar) +
        p(
          "M0,-300 C30,-220 60,-190 84,-180 C70,-160 60,-164 50,-166 C70,-110 96,-90 116,-80 C96,-60 80,-66 66,-68 C90,-20 112,-6 130,4 C60,24 -60,24 -130,4 C-112,-6 -90,-20 -66,-68 C-80,-66 -96,-60 -116,-80 C-96,-90 -70,-110 -50,-166 C-60,-164 -70,-160 -84,-180 C-60,-190 -30,-220 0,-300Z",
          f
        ) +
        ln(
          "M-30,-190 q14,-30 26,0 q12,-26 26,4 M-56,-90 q18,-36 34,0 q14,-34 32,2 q14,-30 30,0 M-70,-14 q20,-36 36,0 q18,-34 36,2 q16,-34 36,-2",
          l,
          6
        ),
      k
    );

  function build() {
    // ================= HOUSE =================
    const cols = [240, 540, 840];
    const W = [
      // x,y, interior, month, day, person
      [240, 600, K.sky, "Jan", "12", { s: S.a, h: "curly", t: K.yel, tl: K.org }],
      [540, 600, K.yel, "Mar", "04", { s: S.c, h: "short", hc: "#B9562F", t: K.dgr, beard: "#B9562F" }],
      [840, 600, K.sage, "Apr", "21", { s: S.b, h: "hijab", hc: K.sky, t: K.mar, hl: K.cream }],
      [
        240,
        850,
        K.yel,
        "Jun",
        "09",
        { s: S.e, h: "bun", hc: "#E9E4D6", hl: "#C6BFAE", bc: "#A79F8E", gl: K.mar, t: K.sky, tl: K.cream },
      ],
      [840, 850, K.sky, "Aug", "30", { s: S.d, h: "fade", t: K.org, gl: K.dk }],
      [240, 1100, K.sage, "Oct", "17", { s: S.c, h: "long", hc: "#6b3a28", t: K.dgr, scarf: K.yel }],
      [840, 1100, K.yel, "Nov", "26", { s: S.b, h: "bob", hc: K.dk, t: K.sky, tl: K.cream }],
    ];
    let house = "";
    house +=
      p("M770,250 h110 v-150 h-110Z", K.mar) +
      rc(756, 76, 138, 40, K.cream, 18) +
      g(
        "smoke",
        [0, 1, 2, 3].map((i) => `<circle class="smk" r="${22 + i * 5}" fill="${K.cream}" opacity=".8"/>`).join("")
      );
    house += rc(84, 540, 912, 830, K.red, 8);
    for (let i = 0; i < 10; i++)
      house += ln(
        `M${96 + RR(0, 60)},${620 + i * 80} H${984 - RR(0, 60)}`,
        K.redD,
        3,
        `stroke-dasharray="${RR(120, 300)} ${RR(20, 60)}"`
      );
    house += p("M30,566 L176,196 Q540,150 904,196 L1050,566 Q540,590 30,566Z", K.pine);
    for (let i = 0; i < 4; i++)
      house += ln(
        `M${180 - i * 32},${270 + i * 78} Q540,${254 + i * 80} ${900 + i * 32},${270 + i * 78}`,
        K.roof,
        4,
        `stroke-dasharray="60 26"`
      );
    house += p(
      "M150,214 C160,160 240,150 300,158 C440,132 640,130 760,152 C860,142 930,170 932,216 C926,248 896,232 880,214 C860,246 812,240 800,206 C770,196 730,222 700,200 C600,184 520,206 470,190 C430,214 380,206 350,196 C310,232 262,226 250,206 C226,250 156,256 150,214Z",
      K.cream
    );
    house += g(
      "roofA",
      g("ra1", T(540, 336, "Behind every", 640, 116, K.cream)) +
        g("ra2", T(540, 440, "appointment", 780, 128, K.yel)) +
        g("ra3", T(540, 538, "this year", 640, 104, K.cream))
    );
    house += g(
      "roofB",
      g("rb1", T(540, 362, "Merry", 640, 176, K.cream)) + g("rb2", T(540, 530, "Christmas", 800, 178, K.yel))
    );
    house += lights("M44,570 Q160,610 270,574 Q400,616 540,576 Q680,616 810,574 Q930,610 1036,570", 22, K.yel);
    W.forEach(([x, y, f, m, d, o], i) => {
      const id = "cw" + i,
        w = 95,
        h = 196;
      defs += `<clipPath id="${id}"><rect x="${x - w}" y="${y}" width="190" height="${h}"/></clipPath>`;
      house +=
        rc(x - w - 9, y - 9, 208, h + 18, K.cream, 6) +
        rc(x - w, y, 190, h, f, 0) +
        `<g clip-path="url(#${id})">${g("pp" + i, `<g transform="translate(${x} ${y + 108}) scale(1.08)">` + body(o) + g("hd" + i, head(o) + `${o.h === "hijab" ? "" : `<g class="xh">${hat(i % 2 ? K.red : K.dgr, i % 2 ? K.redD : K.pine)}</g>`}`) + wave(o, i % 2 ? -1 : 1) + "</g>")}</g>`;
      for (const q of [-1, 1]) {
        const sx = x + q * w,
          X0 = q < 0 ? 0 : -95;
        house += `<g transform="translate(${sx} ${y})"><g class="sh" data-i="${i}">${rc(X0, -2, 95, h + 4, i % 2 ? K.dgr : K.pine, 4)}${ln([0, 1, 2].map((k) => `M${X0 + 14},${26 + k * 14} h67 M${X0 + 14},${h - 24 - k * 14} h67`).join(" "), K.grn, 4)}<g class="lb">${rc(X0 + 9, 68, 77, 64, K.cream, 6)}${T(X0 + 47.5, q < 0 ? 112 : 116, q < 0 ? m : d, 64, q < 0 ? 40 : 50, K.mar)}</g></g></g>`;
      }
      house += p(
        `M${x - 116},${y + h + 4} C${x - 90},${y + h - 10} ${x + 80},${y + h - 12} ${x + 116},${y + h + 4} L${x + 112},${y + h + 20} H${x - 112}Z`,
        K.cream
      );
    });
    // door 25: a real window into the room
    const doorBack = rc(391, 856, 298, 500, K.cream, 8);
    const leaf = (q) => {
      const X0 = q < 0 ? 0 : -135;
      return `<g transform="translate(${540 + q * 135} 870)"><g class="dr">${rc(X0, 0, 135, 482, K.yel, 0)}${rc(X0 + 18, 28, 99, 150, K.org, 6)}${rc(X0 + 18, 316, 99, 140, K.org, 6)}${ln(`M${X0 + 30},42 h50 M${X0 + 30},330 h40`, K.cream, 3)}<g class="lb">${T(X0 + (q < 0 ? 96 : 39), 290, q < 0 ? "2" : "5", 90, 120, K.mar)}</g>${c(q < 0 ? 118 : -118, 250, 8, K.mar)}</g></g>`;
    };
    const doorFront =
      leaf(-1) + leaf(1) + g("dec", rc(446, 820, 188, 58, K.mar, 10) + T(540, 864, "Dec", 120, 48, K.cream));
    let ground =
      p(
        "M-700,1392 C-300,1330 0,1366 200,1352 C480,1336 760,1366 1080,1344 C1400,1330 1600,1370 1900,1380 V2700 H-700Z",
        K.cream
      ) +
      ln(
        "M60,1400 q60,-12 130,-4 M880,1392 q70,-10 120,0 M30,1680 q90,-20 190,-4 M700,1846 q120,-24 240,0 M120,1860 q70,-14 150,0",
        K.bg2,
        5
      );
    const outerDecor =
      fir(-10, 1420, 1.35) + fir(1094, 1410, 1.25, K.grn2) + fir(-190, 1400, 1.6, K.grn2) + fir(1280, 1400, 1.6);
    const front =
      fir(20, 1880, 0.72, K.pine, K.dgr) +
      fir(1056, 1884, 0.78, K.pine, K.dgr) +
      gift(150, 1744, 120, 104, K.red, K.redD, K.redL) +
      gift(770, 1756, 130, 96, K.sky, K.skyD, K.skyL) +
      gift(300, 1790, 84, 70, K.yel, K.yelD, K.yelL);
    const txtA =
      g("ga1", T(540, 1482, "was a person", 800, 124, K.redD)) +
      g("ga2", T(540, 1606, "we’re glad we met.", 900, 124, K.mar));
    const nameSign = () => {
      const w = NAME.split(/\s+/);
      if (fit(NAME, 800, 104) >= 66 || w.length < 2)
        return T(532, 1470, "from all of us at", 560, 64, K.mar) + T(532, 1576, NAME, 800, 104, K.redD);
      let k = 1,
        best = 1e9;
      for (let i = 1; i < w.length; i++) {
        const d = Math.max(w.slice(0, i).join(" ").length, w.slice(i).join(" ").length);
        if (d < best) {
          best = d;
          k = i;
        }
      }
      const A = w.slice(0, k).join(" "),
        Z = w.slice(k).join(" "),
        z = Math.min(fit(A, 800, 74), fit(Z, 800, 74));
      return (
        T(532, 1452, "from all of us at", 560, 50, K.mar) +
        T(532, 1524, A, 9999, z, K.redD) +
        T(532, 1594, Z, 9999, z, K.redD)
      );
    };
    const sign = g(
      "sign",
      rc(200, 1560, 34, 150, K.mar, 6) +
        rc(846, 1560, 34, 150, K.mar, 6) +
        rc(98, 1396, 884, 232, K.orgD, 20) +
        rc(90, 1386, 884, 232, K.yel, 20) +
        ln("M120,1410 h200 M700,1598 h230", K.yelL, 5) +
        nameSign() +
        p(
          "M84,1396 C110,1366 200,1376 260,1382 C400,1366 560,1384 700,1374 C820,1366 940,1366 980,1394 C960,1412 900,1396 860,1402 C700,1392 500,1404 380,1396 C260,1412 150,1396 84,1396Z",
          K.cream
        ) +
        p("M150,1722 q70,-36 140,0Z M790,1722 q70,-36 150,0Z", K.snow2)
    );

    // ================= ROOM =================
    let wall = rc(-600, -600, 4200, 2120, K.bg, 0);
    for (let i = 0; i < 150; i++) {
      const x = (i % 25) * 120 - 300 + (Math.floor(i / 25) % 2) * 60,
        y = 60 + Math.floor(i / 25) * 230;
      wall += ln(`M${x},${y} v18 M${x - 8},${y + 6} l16,8 M${x + 8},${y + 6} l-16,8`, K.wall, 4);
    }
    wall +=
      rc(-600, 1450, 4200, 40, K.cream, 0) +
      rc(-600, 1486, 4200, 1200, K.bg2, 0) +
      ln("M-100,1560 h500 M620,1700 h460 M1100,1580 h300 M1500,1850 h500 M2100,1620 h300 M100,1830 h380", K.bg, 5);
    // fireplace
    let bricks = "";
    for (let r = 0; r < 9; r++)
      for (let k = 0; k < 8; k++) {
        const x = 70 + k * 126 + (r % 2 ? -60 : 0);
        bricks += rc(x, 742 + r * 78, 116, 68, (r * 3 + k * 5) % 7 === 0 ? K.brick : K.yel, 8);
      }
    defs += `<clipPath id="fpc"><rect x="80" y="735" width="920" height="715"/></clipPath><clipPath id="opn"><rect x="0" y="0" width="1080" height="1404"/></clipPath>`;
    const flame = (x, y, k, f, i) =>
      `<g transform="translate(${x} ${y}) scale(${k})"><path class="fl" data-i="${i}" d="M0,0 C-60,0 -78,-50 -52,-98 C-36,-128 -40,-150 -30,-176 C-10,-150 0,-140 4,-112 C18,-150 10,-190 26,-232 C52,-180 80,-120 72,-64 C68,-20 44,0 0,0Z" fill="${f}"/></g>`;
    let fire =
      rc(80, 735, 920, 715, K.yelD, 0) +
      `<g clip-path="url(#fpc)">${bricks}</g>` +
      p("M214,812 C400,802 680,802 866,812 L872,1410 H208Z", K.mar) +
      p("M214,812 C400,802 680,802 866,812 L867,860 C680,850 400,850 213,860Z", K.marD) +
      `<g id="flames" clip-path="url(#opn)">${flame(420, 1376, 1.05, "#EFA23A", 0)}${flame(660, 1376, 1.0, "#EFA23A", 1)}${flame(540, 1380, 1.45, "#EFA23A", 2)}${flame(470, 1382, 0.8, "#FBD98C", 3)}${flame(610, 1382, 0.85, "#FBD98C", 4)}${flame(540, 1384, 1.0, "#FBE3A6", 5)}${flame(545, 1386, 0.62, "#F8513D", 6)}</g>` +
      at(
        540,
        1380,
        rc(-190, -32, 380, 58, K.dk, 28) +
          c(176, -3, 28, "#4b2d25") +
          ln("M176,-14 q12,10 0,20 q-14,-8 0,-20 M-150,-14 h90 M-20,8 h110", "#8a5a48", 3),
        1,
        -5
      ) +
      at(540, 1392, rc(-150, -24, 300, 48, "#3a231d", 24), 1, 4) +
      p("M30,1410 H1050 L1100,1500 H-20Z", K.org) +
      ln("M40,1446 H1040 M10,1478 H700", K.cream, 4);
    const candle = (x, y, h) =>
      rc(x - 27, y - h, 54, h, K.cream, 8) +
      ln(`M${x},${y - h} v-16`, K.dk, 4) +
      `<g transform="translate(${x} ${y - h - 14})"><path class="fl" data-i="${x % 7}" d="M0,0 C-14,-8 -8,-26 2,-42 C12,-24 14,-8 0,0Z" fill="#EFA23A"/></g>` +
      ln(`M${x - 14},${y - h + 14} v${h * 0.4}`, K.bg2, 4);
    fire += candle(150, 1470, 120) + candle(214, 1486, 84) + candle(930, 1480, 104);
    const frame =
      rc(110, 196, 860, 330, K.dgr, 14) +
      rc(134, 220, 812, 282, K.cream, 6) +
      g("sotoday", T(540, 412, "So today,", 700, 176, K.redD)) +
      ln("M160,246 h60 M860,478 h60", K.sage, 6);
    const shelf =
      rc(10, 632, 1060, 104, K.org, 8) +
      ln("M40,664 h260 M420,700 h300 M800,660 h230", K.orgD, 4) +
      ln("M30,646 h330", K.cream, 3, 'opacity=".6"');
    const top =
      garland(-10, 1090, 618, 26) +
      lights("M-10,610 Q120,680 240,612 Q380,560 500,624 Q640,680 760,616 Q900,560 1090,630", 20);
    const tag = g(
      "offer",
      ln("M0,-70 C-30,-30 20,-10 0,24", K.dk, 6) +
        p("M-300,90 L-240,10 H280 Q310,10 310,40 V240 Q310,270 280,270 H-240 L-300,190Z", K.sky) +
        c(-238, 140, 18, K.mar) +
        T(30, 182, "no offers.", 470, 128, K.mar) +
        ln("M-190,38 h150 M180,246 h90", K.cream, 5)
    );
    const rem = g(
      "remind",
      ln("M0,-70 C24,-30 -14,-10 0,24", K.dk, 6) +
        p("M-330,14 Q-330,4 -318,4 H318 Q330,4 330,16 V270 L280,300 H-318 Q-330,300 -330,288Z", K.sage) +
        p("M330,270 L280,300 L276,262Z", K.sageD) +
        at(0, 72, p("M-30,24 C-26,-34 26,-34 30,24 L40,34 H-40Z", K.org) + c(0, 42, 9, K.mar) + c(0, -24, 7, K.org)) +
        T(0, 222, "No reminders.", 580, 120, K.mar)
    );
    const stock = (i, f, l, t, mx) =>
      g(
        "st" + i,
        ln("M0,-30 q-22,-36 0,-44 q22,8 0,44", f, 16) +
          p(
            "M-126,60 H126 C122,180 128,270 118,350 C108,430 50,480 -30,530 C-100,570 -196,556 -200,488 C-202,440 -140,430 -120,372 C-112,300 -122,180 -126,60Z",
            f
          ) +
          ln("M-180,500 q30,40 90,12 M96,300 q-4,70 -46,108 M-60,410 q-14,30 -40,46", l, 4) +
          rc(-142, -34, 284, 118, K.cream, 30) +
          ln("M-110,-8 q40,-10 80,0 M20,54 q50,10 90,-4", K.bg2, 4) +
          T(0, 226, t, 232, mx, K.mar)
      );
    const socks =
      stock(0, K.org, "#FBD98C", "Just", 90) +
      stock(1, K.grn, K.cream, "thank", 116) +
      stock(2, K.sky, K.cream, "you.", 90);
    fire += g("", "", "");
    const near1 =
      gift(56, 1640, 190, 160, K.grn, K.dgr, K.grnL) +
      gift(800, 1660, 210, 150, K.red, K.redD, K.redL) +
      gift(640, 1720, 120, 100, K.sage, K.sageD, K.sageL);
    // family
    const win =
      rc(1530, 196, 540, 470, K.cream, 10) +
      rc(1556, 222, 488, 418, K.pine, 0) +
      c(1930, 320, 46, K.yel) +
      c(1948, 308, 40, K.pine) +
      p("M1556,560 C1680,500 1800,560 1900,530 C1980,510 2020,530 2044,540 V640 H1556Z", K.cream) +
      fir(1660, 580, 0.5) +
      fir(1840, 590, 0.38, K.grn2) +
      [...Array(14)].map((_, i) => `<circle class="ws" data-i="${i}" r="5" fill="${K.cream}"/>`).join("") +
      rc(1790, 222, 20, 418, K.cream, 0) +
      rc(1556, 420, 488, 20, K.cream, 0) +
      rc(1500, 650, 600, 34, K.org, 8) +
      p(
        "M1490,170 H1600 C1600,330 1580,470 1500,600 C1484,460 1490,300 1490,170Z M2110,170 H2000 C2000,330 2020,470 2100,600 C2116,460 2110,300 2110,170Z",
        K.red
      ) +
      ln(
        "M1520,200 q8,180 -6,300 M2080,200 q-8,180 6,300 M1556,200 q4,120 -20,240 M2044,200 q-4,120 20,240",
        K.redD,
        4
      ) +
      rc(1460, 158, 680, 26, K.mar, 12);
    const swagL = lights("M1080,60 Q1280,180 1470,130 Q1800,60 2130,130 Q2300,170 2500,60", 22, K.yel);
    const rug = `<ellipse cx="1800" cy="1690" rx="600" ry="130" fill="${K.sage}"/><ellipse cx="1800" cy="1690" rx="520" ry="100" fill="none" stroke="${K.cream}" stroke-width="8" stroke-dasharray="40 24"/>`;
    const sofa =
      p("M1370,1300 C1350,900 1370,820 1440,808 C1680,786 1920,786 2160,808 C2230,820 2250,900 2230,1300Z", K.yel) +
      ln("M1800,812 V1100 M1420,850 q180,-24 330,-16 M1860,836 q160,-6 300,16", K.yelD, 5) +
      rc(1300, 1300, 1000, 270, K.yelD, 30);
    const arms =
      p("M1262,1130 C1262,1050 1392,1050 1392,1130 V1590 H1272Z", K.yel) +
      p("M2208,1130 C2208,1050 2338,1050 2338,1130 L2328,1590 H2208Z", K.yel) +
      ln("M1290,1130 q30,-40 70,-6 M2236,1130 q30,-40 70,-6", K.cream, 5) +
      rc(1300, 1586, 40, 60, K.mar, 6) +
      rc(2260, 1586, 40, 60, K.mar, 6);
    const P = {
      gran: {
        s: S.b,
        h: "bun",
        hc: "#E9E4D6",
        hl: "#C6BFAE",
        bc: "#A79F8E",
        gl: K.mar,
        t: K.sky,
        tl: K.cream,
        closed: true,
      },
      dad: { s: S.d, h: "fade", t: K.sage, tl: K.cream, beard: "#241512" },
      mum: { s: S.b, h: "long", hc: "#4a271d", t: K.dgr, tl: K.grn },
      kid: { s: S.a, h: "curly", t: K.org, tl: K.yel, m: "line" },
    };
    const per = (id, x, y, k, o, h) => g(id, at(x, y, body(o) + g(id + "h", head(o) + (h || "")), k));
    const dog = g(
      "dog",
      at(
        2146,
        1050,
        p("M-80,190 C-90,60 -50,20 0,20 C50,20 90,60 80,190Z", K.cream) +
          p("M-56,-30 C-60,-80 60,-80 56,-30 C62,20 40,50 0,52 C-40,50 -62,20 -56,-30Z", "#C98A50") +
          p("M-14,-66 H14 L18,0 C40,10 34,50 0,52 C-34,50 -40,10 -18,0Z", K.cream) +
          p(
            "M-50,-50 C-90,-50 -98,10 -78,38 C-60,30 -50,0 -46,-30Z M50,-50 C90,-50 98,10 78,38 C60,30 50,0 46,-30Z",
            "#8a5230"
          ) +
          `<g class="eyes" data-s="9">${c(-26, -12, 6, K.dk) + c(26, -12, 6, K.dk)}</g>` +
          p("M-14,6 Q0,-2 14,6 Q8,22 0,22 Q-8,22 -14,6Z", K.dk) +
          ln("M0,22 q-4,14 -18,12 M0,22 q4,14 18,12", K.dk, 3.5) +
          g("tongue", p("M-9,32 h18 v16 q-9,14 -18,0Z", "#F8513D")) +
          ln("M-46,62 Q0,84 46,62", K.red, 16) +
          c(0, 84, 11, K.yel),
        1.12
      )
    );
    const blanket = g(
      "blanket",
      p(
        "M1356,1206 C1450,1176 1530,1190 1610,1206 C1700,1226 1760,1204 1800,1204 C1860,1204 1930,1226 2010,1204 C2100,1180 2180,1184 2246,1206 C2262,1330 2252,1480 2262,1596 C1960,1620 1640,1620 1340,1596 C1350,1470 1340,1320 1356,1206Z",
        K.red
      ) +
        ln(
          "M1362,1236 C1450,1206 1530,1220 1610,1236 C1700,1256 1760,1234 1800,1234 C1860,1234 1930,1256 2010,1234 C2100,1210 2180,1214 2240,1236",
          K.cream,
          9,
          'stroke-dasharray="26 16"'
        ) +
        ln(
          [...Array(31)].map((_, i) => `M${1350 + i * 30},${1600 + Math.sin((i / 30) * 3.14) * 14} v26`).join(" "),
          K.cream,
          8
        ) +
        g("btx", T(1800, 1408, "Enjoy your", 800, 176, K.cream) + T(1800, 1564, "people.", 700, 186, K.yel)) +
        ln("M1380,1300 q-6,60 0,120 M2220,1290 q8,70 0,130", K.redD, 5)
    );
    const foot = (i, x, f, z) =>
      `<g transform="translate(${x} 1612)"><g class="ft" data-i="${i}">${p("M-26,0 C-34,50 -34,86 0,88 C34,86 34,50 26,0Z", f)}${ln("M-22,24 h44 M-26,42 h52", z, 8)}</g></g>`;
    const feet = [
      [1470, K.cream, K.sky],
      [1536, K.cream, K.sky],
      [1650, K.dgr, K.yel],
      [1716, K.dgr, K.yel],
      [1772, K.org, K.red],
      [1826, K.org, K.red],
      [1930, K.sky, K.cream],
      [1996, K.sky, K.cream],
    ]
      .map((a, i) => foot(i, ...a))
      .join("");
    // cookie: seen small in the family shot, then full screen
    defs += `<mask id="bm" maskUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260"><rect x="-130" y="-130" width="260" height="260" fill="#fff"/><g id="bite" fill="#000"><circle cx="-33" cy="-96" r="24"/><circle cx="0" cy="-90" r="28"/><circle cx="33" cy="-98" r="23"/></g></mask>`;
    let ck = c(4, 6, 100, "#D4842A") + c(0, 0, 100, "#E7A757");
    ck += `<circle r="88" fill="none" stroke="#F8F4E2" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/>`;
    for (const [a, b] of [
      [-68, -36],
      [70, -34],
      [-30, 76],
      [4, 82],
      [38, 72],
    ])
      ck += c(a, b, 7, "#6B2D22");
    ck +=
      T(0, -20, "Eat the", 104, 36, "#6B2D22") +
      T(0, 20, "extra", 130, 48, "#C4302A") +
      T(0, 54, "cookie.", 112, 36, "#6B2D22");
    const kidCookie = g(
      "kc",
      ln("M-76,-34 C-122,0 -124,30 -98,40 M76,-34 C122,0 124,30 98,40", K.org, 42) +
        `<g mask="url(#bm)">${ck}</g>` +
        [-1, 1]
          .map(
            (q) =>
              `<g transform="translate(${q * 106} 40) scale(${q} 1)">${ln("M14,-20 L8,20", K.yel, 12)}${p("M10,-24 C-14,-26 -34,-18 -34,-10 C-34,-5 -28,-4 -22,-6 C-32,-3 -36,2 -34,7 C-32,10 -26,8 -22,6 C-30,9 -32,14 -29,18 C-24,22 -10,24 8,20Z", S.a)}</g>`
          )
          .join("")
    );
    const crumbs = [...Array(12)]
      .map(() => `<circle class="cr" r="${RR(2, 4.5).toFixed(1)}" fill="#C9863A"/>`)
      .join("");
    const family =
      win +
      swagL +
      rug +
      sofa +
      per("dad", 1632, 880, 2.0, P.dad, "") +
      per("mum", 1978, 890, 1.95, P.mum, "") +
      per("gran", 1450, 985, 1.8, P.gran, "") +
      dog +
      per("kid", 1800, 1000, 1.62, P.kid, hat(K.dgr, K.pine)) +
      feet +
      blanket +
      arms +
      `<g transform="translate(1800 1190)">${kidCookie}</g>` +
      crumbs;
    const near2 = gift(1290, 1690, 150, 130, K.sky, K.skyD, K.skyL) + gift(2110, 1700, 170, 130, K.dgr, K.pine, K.grn);

    const room =
      wall +
      g("fam", family) +
      g("fir0", tree(1180, 1500, 1.12)) +
      g("fp", fire + tag.replace('id="offer"', 'id="offer"') + rem + shelf + socks + top + frame + near1) +
      near2;
    defs += `<clipPath id="dc"><rect x="405" y="870" width="270" height="482"/></clipPath>`;
    // overlay texture
    let tx = "";
    for (let i = 0; i < 210; i++)
      tx += c(
        RR(0, 1080).toFixed(0),
        RR(0, 1920).toFixed(0),
        (R() ** 3 * 4.2 + 0.8).toFixed(1),
        K.cream,
        `opacity="${RR(0.45, 0.95).toFixed(2)}"`
      );
    for (let i = 0; i < 20; i++) {
      const x = RR(0, 1080),
        y = RR(0, 1920);
      tx += ln(
        `M${x.toFixed(0)},${y.toFixed(0)} q${RR(-20, 20).toFixed(0)},${RR(-20, 20).toFixed(0)} ${RR(-36, 36).toFixed(0)},${RR(-36, 36).toFixed(0)}`,
        K.cream,
        2,
        `opacity=".7"`
      );
    }
    defs += `<filter id="rough" filterUnits="userSpaceOnUse" x="-20" y="-20" width="1120" height="1960"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="pap" filterUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="8"/><feColorMatrix values="0 0 0 0 .17  0 0 0 0 .1  0 0 0 0 .08  0 0 0 -2.6 1.45"/></filter>`;
    const snow = [...Array(60)]
      .map((_, i) => `<circle class="sn" r="${(3 + ((i * 7) % 9) * 0.8).toFixed(1)}" fill="${K.cream}"/>`)
      .join("");
    return `<g${full ? ' filter="url(#rough)"' : ""}><rect id="skyc" x="-20" y="-20" width="1120" height="1960" fill="${K.bg}"/><g id="cam"><g id="hA"><g id="stars">${[...Array(26)].map((_, i) => c(((i * 397) % 1300) - 110, ((i * 211) % 620) - 60, 3 + (i % 3), K.cream)).join("")}</g>${outerDecor}${house}${doorBack}</g><g id="rm" clip-path="url(#dc)"><g transform="translate(405 870) scale(.25)"><g id="rc">${room}</g></g></g><g id="hB">${doorFront}${ground}${sign}${front}${txtA}</g></g><g id="snw">${snow}</g></g><g id="tx">${tx}</g>${full ? '<rect width="1080" height="1920" filter="url(#pap)" opacity=".16"/>' : ""}`;
  }

  // ================= MOTION =================
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    pr = (b, s, d) => cl((b - s) / d),
    io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    sm = (x) => x * x * (3 - 2 * x),
    ou = (x) => 1 - Math.pow(1 - x, 3),
    lp = (a, b, q) => a + (b - a) * q;
  const pop = (b, s, d = 0.9) => {
    const x = pr(b, s, d);
    if (x <= 0) return 0;
    const k = 1.5;
    return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2);
  };
  const E = {},
    el = (i) => E[i] || (E[i] = root.querySelector("#" + i)),
    Q = {},
    qs = (s) => Q[s] || (Q[s] = [...root.querySelectorAll(s)]);
  function set(id, px, py, o = {}) {
    const { x = 0, y = 0, r = 0, s = 1, sx = 1, sy = 1, a = 1 } = o,
      z = (v) => (Math.abs(v) < 0.001 ? 0.001 : v),
      e = typeof id === "string" ? el(id) : id;
    e.setAttribute(
      "transform",
      `translate(${(px + x).toFixed(2)} ${(py + y).toFixed(2)}) rotate(${r.toFixed(3)}) scale(${z(s * sx).toFixed(4)} ${z(s * sy).toFixed(4)}) translate(${-px} ${-py})`
    );
    e.setAttribute("opacity", Math.abs(s * sy) < 0.004 ? 0 : a);
  }
  const show = (id, v) => {
    el(id).style.display = v ? "" : "none";
  };
  const mix = (a, b, q) =>
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(lp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), q))
          .toString(16)
          .padStart(2, "0")
      )
      .join("");
  const RCAM = [
    [0, 540, 960, 1],
    [9.4, 540, 960, 1],
    [16.9, 540, 945, 1.05],
    [18.5, 1800, 1000, 1.02],
    [21.2, 1800, 1000, 1.05],
    [22.7, 1800, 1052, 3.15],
    [25.3, 1800, 1050, 3.25],
    [27, 1800, 985, 1],
    [40, 1800, 985, 1],
  ];
  function rcam(b) {
    let i = 0;
    while (i < RCAM.length - 2 && b > RCAM[i + 1][0]) i++;
    const A = RCAM[i],
      Z = RCAM[i + 1],
      u = pr(b, A[0], Z[0] - A[0]),
      big = Math.abs(A[1] - Z[1]) > 99 || Math.abs(A[3] - Z[3]) > 0.5,
      q = big ? io(u) : sm(u);
    const z = A[3] * Math.pow(Z[3] / A[3], q);
    let k = q;
    if (Math.abs(A[3] - Z[3]) > 0.5) k = (1 / A[3] - 1 / z) / (1 / A[3] - 1 / Z[3]);
    return [lp(A[1], Z[1], k), lp(A[2], Z[2], k), z];
  }
  function draw(t) {
    const b = t / BEAT,
      end = b > 18;
    const zp = b < 17 ? io(pr(b, 7.4, 2)) : 1 - io(pr(b, 26, 2.2)),
      z = Math.pow(4, zp),
      k = (1 / z - 0.25) / 0.75,
      cx = 540,
      cy = 1110 + (960 - 1110) * k;
    const push = end ? 1 + 0.02 * pr(b, 28.2, 5.8) : 1 + 0.02 * pr(b, 0, 7.4) * (zp < 1 ? 1 - zp : 0);
    el("cam").setAttribute("transform", `translate(540 960) scale(${z * push}) translate(${-cx} ${-cy})`);
    const inside = zp >= 0.9999;
    show("hA", !inside);
    show("hB", !inside);
    show("rm", b > 6.8);
    show("snw", !inside);
    el("skyc").setAttribute("fill", end ? K.night : K.bg);
    show("stars", end);
    if (!inside) {
      show("roofA", !end);
      show("roofB", end);
      show("ga1", !end);
      show("ga2", !end);
      show("sign", end);
      const line = (id, y, s, first) => {
        const q = first ? 1 : pop(b, s, 0.8);
        set(id, 540, y, { s: lp(0.6, 1, q), a: cl(q * 2), y: (1 - cl(q)) * 30 });
      };
      if (!end) {
        line("ra1", 310, 0, true);
        line("ra2", 410, 0.35);
        line("ra3", 510, 0.9);
        line("ga1", 1450, 4.3);
        line("ga2", 1570, 5.1);
      } else {
        const q1 = pop(b, 27.3, 1),
          q2 = pop(b, 27.8, 1),
          q3 = pop(b, 28.5, 1.1);
        set("rb1", 540, 320, { s: lp(0.5, 1, q1), a: cl(q1 * 2), r: 1.2 * Math.sin(b * 1.57) });
        set("rb2", 540, 480, { s: lp(0.5, 1, q2), a: cl(q2 * 2), r: -0.8 * Math.sin(b * 1.57) });
        set("sign", 540, 1720, { y: (1 - q3) * 420, a: cl(q3 * 3), r: (1 - cl(q3)) * 5 });
      }
      qs(".sh").forEach((e, j) => {
        const i = +e.dataset.i,
          q = end ? 1 : pop(b, 1.7 + i * 0.42, 0.8),
          s = lp(1, -0.42, q);
        e.setAttribute(
          "transform",
          `scale(${Math.abs(s) < 0.01 ? 0.01 : s} 1) skewY(${(j % 2 ? -1 : 1) * (q > 1 ? 1 : q) * (1 - cl(q)) * 16})`
        );
        e.querySelector(".lb").style.display = s > 0 ? "" : "none";
      });
      for (let i = 0; i < 7; i++) {
        const q = end ? 1 : pop(b, 1.95 + i * 0.42, 1),
          x = [240, 540, 840, 240, 840, 240, 840][i],
          y = [600, 600, 600, 850, 850, 1100, 1100][i];
        set("pp" + i, x, y + 200, {
          y: (1 - q) * 220 + (end ? -Math.abs(Math.sin((b + i * 0.5) * Math.PI * 0.5)) * 7 : 0),
        });
        el("hd" + i).setAttribute("transform", `rotate(${(3.4 * Math.sin(b * 1.57 + i * 1.3)).toFixed(2)} 0 60)`);
      }
      qs(".wave").forEach((e, i) =>
        e.setAttribute("transform", `rotate(${(13 * Math.sin(b * Math.PI * (end ? 1 : 0.8) + i * 1.1)).toFixed(2)})`)
      );
      qs(".xh").forEach((e) => (e.style.display = end ? "" : "none"));
      const dq = end ? 1 : pop(b, 6.9, 1.1);
      qs(".dr").forEach((e) => {
        const s = lp(1, -0.22, dq);
        e.setAttribute("transform", `scale(${Math.abs(s) < 0.01 ? 0.01 : s} 1)`);
        e.querySelector(".lb").style.display = s > 0 ? "" : "none";
      });
      const kn = !end && b > 6.2 && b < 6.9 ? Math.sin((b - 6.2) * 50) * 3 * (1 - (b - 6.2) / 0.7) : 0;
      set("dec", 540, 850, { x: kn });
      qs(".smk").forEach((e, i) => {
        const u = (b * 0.16 + i * 0.25) % 1;
        e.setAttribute("cx", 825 + Math.sin(u * 5 + i) * 22 * u * 2 + u * 50);
        e.setAttribute("cy", 66 - u * 230);
        e.setAttribute("opacity", 0.8 * (1 - u) * cl(u * 6));
      });
    }
    qs(".bulbs").forEach((e, i) => e.setAttribute("opacity", 0.72 + 0.28 * Math.sin(b * Math.PI + i)));
    qs(".eyes").forEach((e, i) => {
      const u = (b + i * 1.37) % 6.3,
        s = u < 0.22 ? 0.12 : 1;
      e.setAttribute("transform", `translate(0 -3) scale(1 ${s}) translate(0 3)`);
    });
    // snow
    if (!inside)
      qs(".sn").forEach((e, i) => {
        const sp = 70 + ((i * 7) % 9) * 15,
          x = ((((i * 263.7 + 24 * Math.sin(t * 0.9 + i) - cx) % 1120) + 1120) % 1120) - 20,
          y = ((i * 417.3 + t * sp) % 1980) - 30;
        e.setAttribute("cx", x.toFixed(1));
        e.setAttribute("cy", y.toFixed(1));
        e.setAttribute("opacity", end ? 0.95 : 0.85);
      });
    // ---- room
    if (b > 6.8) {
      const [rx, ry, rz] = rcam(b);
      el("rc").setAttribute("transform", `translate(540 960) scale(${rz}) translate(${-rx} ${-ry})`);
      const f = rx < 1500,
        m = rx > 800;
      show("fp", f);
      show("fam", m);
      if (f) {
        let fl = 0;
        for (const h of [12.15, 14.05]) if (b > h) fl += Math.exp(-3 * (b - h)) * Math.min(1, (b - h) * 8);
        qs(".fl").forEach((e, i) => {
          const n = +e.dataset.i,
            big = i < 7;
          e.setAttribute(
            "transform",
            `skewX(${(6 * Math.sin(b * 4.1 + n * 2)).toFixed(2)}) scale(${(1 + 0.07 * Math.sin(b * 5 + n)).toFixed(3)} ${(1 + 0.13 * Math.sin(b * 6.3 + n * 1.7) + (big ? fl * 0.75 : 0)).toFixed(3)})`
          );
        });
        const so = pop(b, 9, 0.9);
        set("sotoday", 540, 360, { s: lp(0.6, 1, so), a: cl(so * 2) });
        const hang = (id, s0, s1) => {
          const q = pop(b, s0, 0.9),
            dn = pr(b, s1, 0.62),
            d = dn * dn;
          const sw = 5 * Math.sin((b - s0) * 4) * Math.exp(-(b - s0) * 1.1);
          el(id).setAttribute(
            "transform",
            `translate(540 ${790 + (1 - q) * -60 + d * 520}) rotate(${sw + d * 50}) scale(${Math.max(0.001, lp(0.35, 1, q) * lp(1, 0.12, d))})`
          );
          el(id).setAttribute("opacity", b < s0 || dn >= 1 ? 0 : cl(q * 2));
        };
        hang("offer", 9.9, 11.7);
        hang("remind", 12.1, 13.6);
        [
          [212, 14.2],
          [540, 14.75],
          [862, 15.3],
        ].forEach(([x, s], i) => {
          const q = pop(b, s, 0.95),
            sw =
              6 * Math.sin((b - s) * 3.6 + i * 0.2) * Math.exp(-Math.max(0, b - s) * 0.55) +
              1.2 * Math.sin(b * 1.6 + i);
          el("st" + i).setAttribute(
            "transform",
            `translate(${x} ${i === 1 ? 752 : 732}) rotate(${sw.toFixed(2)}) scale(${Math.max(0.001, lp(0.7, 1, q) * (b < s ? 0 : 1)).toFixed(3)} ${Math.max(0.001, q).toFixed(3)})`
          );
        });
      }
      if (m) {
        const q = pop(b, 17.7, 1.3),
          q2 = end && b > 19 ? 1 : q;
        set("blanket", 1800, 1600, { y: (1 - q2) * 330, sy: 1 + 0.006 * Math.sin(b * 1.6) });
        const br = (n) => 1 + 0.008 * Math.sin(b * 1.57 + n);
        set("dad", 1632, 1200, { sy: br(0) });
        set("mum", 1978, 1200, { sy: br(1) });
        set("gran", 1450, 1200, { sy: br(2) });
        set("kid", 1800, 1200, { sy: br(3) });
        el("btx").setAttribute("opacity", 1 - io(pr(b, 21.3, 0.8)) + io(pr(b, 25.8, 0.8)));
        const look = io(pr(b, 21, 1));
        const hr = (id, a, o) =>
          el(id).setAttribute("transform", `rotate(${(a + 2.5 * Math.sin(b * 1.57 + o)).toFixed(2)} 0 60)`);
        hr("dadh", 5 + look * 3, 0);
        hr("mumh", -6 - look * 3, 1.4);
        hr("granh", 7, 2.2);
        const up = io(pr(b, 22.9, 0.55)) - io(pr(b, 23.75, 0.6)),
          chew = b > 23.75 && b < 28;
        hr("kidh", up * 5 + (chew ? 1.5 * Math.sin(b * 9) : 0), 3);
        set("kc", 0, 0, { y: -74 * up + 3 * Math.sin(b * 1.57) * (1 - up), r: 2 * Math.sin(b * 1.2) * (1 - up) });
        el("bite").style.display = b >= 23.45 ? "" : "none";
        const mo = el("kidh").querySelector(".mouth"),
          open = b > 23 && b < 23.5;
        mo.setAttribute(
          "transform",
          `translate(0 28) scale(${chew ? 0.75 + 0.2 * Math.sin(b * 12) : 1} ${chew ? 1 + 0.7 * Math.sin(b * 12) : 1}) translate(0 -28)`
        );
        qs(".cr").forEach((e, i) => {
          const d = (b - 23.45 - (i % 3) * 0.08) * BEAT;
          if (d <= 0 || d > 1) {
            e.setAttribute("opacity", 0);
            return;
          }
          const a = i * 2.4;
          e.setAttribute("opacity", cl((1 - d) * 3));
          e.setAttribute("cx", 1800 + Math.cos(a) * (14 + d * 60));
          e.setAttribute("cy", 1038 + Math.sin(a) * 14 - 50 * d + 260 * d * d);
        });
        set("dog", 2146, 1200, { r: -3 + 2.5 * Math.sin(b * 1.57) });
        el("tongue").setAttribute(
          "transform",
          `translate(0 32) scale(1 ${(1 + 0.35 * Math.sin(b * 8)).toFixed(3)}) translate(0 -32)`
        );
        qs(".ft").forEach((e, i) =>
          e.setAttribute(
            "transform",
            `rotate(${(9 * Math.sin(b * Math.PI * 0.5 * (i > 3 && i < 6 ? 2 : 1) + (i % 2 ? 0.6 : 0))).toFixed(2)})`
          )
        );
        qs(".ws").forEach((e, i) => {
          e.setAttribute("cx", 1566 + ((i * 137) % 470) + 8 * Math.sin(b + i));
          e.setAttribute("cy", 228 + ((i * 91 + t * 42) % 404));
        });
      }
    }
  }
  const inner = build();
  const holder = document.createElement("div");
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920" role="img" aria-label="Christmas greeting video"><defs>${font ? `<style>@font-face{font-family:Caprasimo;src:url(${FONT})}</style>` : ""}${defs}</defs>${inner}</svg>`;
  const root = holder.firstChild;
  return { svg: root, draw };
}

/* ---------- what the page uses ---------- */
/** Loads the lettering, which is also needed to measure the company name. */
export async function loadFont() {
  document.fonts.add(await new FontFace("Caprasimo", `url(${FONT})`).load());
}

export const music = () => loadMusic("/audio/christmas-present.m4a");

/**
 * The scene for these details: { svg, draw(seconds) }. `texture` adds the paper grain
 * and `font` packs the lettering inside, for turning it into a picture.
 */
export function createStage({ template, company }, { texture = false, font = false } = {}) {
  const { colors } = PRESENTS.find(({ id }) => id === template) ?? PRESENTS[0];
  // Control characters aren't allowed in an SVG.
  const name = company.replace(/\p{Cc}/gu, " ").trim() || "Your Company Name";
  return makeStage(palette(colors), name, texture, font);
}

const toUrl = (svg) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));

/** The greeting as a small picture, for the color cards. */
export function stillImage(details) {
  const { svg, draw } = createStage(details, { font: true });
  draw(STILL);
  svg.setAttribute("width", 360);
  svg.setAttribute("height", 640);
  return toUrl(svg);
}

/** Makes the MP4. Resolves to { blob, silent }, or null when this browser can't. */
export async function makeVideo(details, { width = 1080, bitrate = 9e6, onProgress } = {}) {
  const { svg, draw } = createStage(details, { texture: true, font: true });
  const paint = async (context, t) => {
    draw(t);
    const image = new Image();
    image.src = toUrl(svg);
    await image.decode();
    context.drawImage(image, 0, 0, context.canvas.width, context.canvas.height);
  };
  // Draw one frame first: the lettering inside the picture needs a moment to settle.
  const warmUp = document.createElement("canvas");
  warmUp.width = warmUp.height = 16;
  await paint(warmUp.getContext("2d"), 0);
  await new Promise((r) => setTimeout(r, 150));
  return encodeVideo({ paint, duration: DURATION, music: await music(), width, bitrate, onProgress });
}
