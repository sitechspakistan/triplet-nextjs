// Targets for the "What is" morph: the three strokes of the Creative Triplet C
// (teal, coral, orange) turn into a symbol for each service, then `extras`
// (rays or sparkles) are drawn in around it. Coordinates use a 400×400 box.

export const C_STROKES = [
  "M307,110A140,140 0 0 0 79,130",
  "M79,130A140,140 0 0 0 79,270",
  "M79,270A140,140 0 0 0 307,290",
];

const RAYS = ["M200,22 L200,46", "M80,72 L97,89", "M320,72 L303,89", "M40,170 L64,170", "M360,170 L336,170"];

export const SHAPES = {
  // Lightbulb: glass, filament, screw base.
  bulb: {
    paths: [
      "M150,262 C112,232 100,196 108,158 C120,100 162,76 200,76 C238,76 280,100 292,158 C300,196 288,232 250,262",
      "M178,262 L178,214 C178,192 222,192 222,214 L222,262",
      "M160,300 L240,300 M176,334 L224,334",
    ],
    widths: [24, 18, 24],
    extras: RAYS,
    label: "The Creative Triplet C turning into a lightbulb",
  },
  // Phone: body, play button, home bar.
  phone: {
    paths: [
      "M146,50 L254,50 C272,50 284,62 284,80 L284,320 C284,338 272,350 254,350 L146,350 C128,350 116,338 116,320 L116,80 C116,62 128,50 146,50 Z",
      "M182,156 L240,196 L182,236 Z",
      "M180,310 L220,310",
    ],
    widths: [22, 18, 18],
    extras: ["M318,96 L344,78", "M326,140 L356,140", "M318,184 L344,202", "M82,96 L56,78", "M74,140 L44,140"],
    label: "The Creative Triplet C turning into a phone playing a video",
  },
  // Box: lid, left face, right face.
  cube: {
    paths: [
      "M200,74 L318,134 L200,194 L82,134 Z",
      "M82,134 L82,272 L200,334 L200,194",
      "M200,194 L200,334 L318,272 L318,134",
    ],
    widths: [22, 22, 22],
    extras: ["M200,10 L200,40", "M110,40 L124,62", "M290,40 L276,62", "M50,110 L74,120", "M350,110 L326,120"],
    label: "The Creative Triplet C turning into a product box",
  },
  // Open book: left page, spine, right page.
  book: {
    paths: [
      "M200,124 C162,98 114,96 68,110 L68,304 C114,290 162,292 200,318",
      "M200,124 L200,318",
      "M200,124 C238,98 286,96 332,110 L332,304 C286,290 238,292 200,318",
    ],
    widths: [22, 16, 22],
    extras: RAYS.map((d) => d.replace(/(\d+),(\d+)/g, (_, x, y) => `${x},${y - 20}`)),
    label: "The Creative Triplet C turning into an open book",
  },
};
