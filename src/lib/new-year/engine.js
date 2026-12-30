// The New Year video: draws the visitor's logo over our animation, and makes the MP4 and
// the picture, all in the visitor's browser.
import { encodeVideo } from "@/lib/mp4";
import { cleanLogo, dressLogo } from "./logo";
import { canRead, openFrames, readMp4 } from "./source-video";

export const DURATION = 12;
/** The moment the preview rests on, and the one the picture shows. */
export const STILL = 11.4;
/** When the logo pops in. */
export const LOGO_FROM = 8.62;

const WIDTH = 1080;
const HEIGHT = 1920;
const LONGEST = 1400; // logos are worked on at this size at most
const BITRATE = 1e7;
const TILT = (-6 * Math.PI) / 180;

const videoFile = ({ id }) => `/new-year/${id}.mp4`;
const stillFile = ({ id }) => `/new-year/${id}.jpg`;

function newCanvas(width, height, options) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", options);
  context.imageSmoothingQuality = "high";
  return [canvas, context];
}

async function loadImage(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

/** Reads a picture file or address into pixels, for `makeArt`. Rejects when it isn't a picture. */
export async function readLogo(source) {
  const src = typeof source === "string" ? source : URL.createObjectURL(source);
  try {
    const image = await loadImage(src);
    // SVGs have no pixels of their own, and some have no size either.
    const w = image.naturalWidth || 800;
    const h = image.naturalHeight || 400;
    const scale = LONGEST / Math.max(w, h);
    const k = source.type === "image/svg+xml" ? scale : Math.min(1, scale);
    const width = Math.max(1, Math.round(w * k));
    const height = Math.max(1, Math.round(h * k));
    const [, context] = newCanvas(width, height, { willReadFrequently: true });
    context.drawImage(image, 0, 0, width, height);
    return context.getImageData(0, 0, width, height);
  } finally {
    if (src !== source) URL.revokeObjectURL(src);
  }
}

export { cleanLogo };

function toCanvas(pixels, { width, height }, shownWidth) {
  let [canvas, context] = newCanvas(width, height);
  context.putImageData(new ImageData(pixels, width, height), 0, 0);
  // Halving step by step keeps thin lines smooth when a large logo is shown small.
  while (canvas.width > shownWidth * 2.2) {
    const [half, halfContext] = newCanvas(Math.ceil(canvas.width / 2), Math.ceil(canvas.height / 2));
    halfContext.drawImage(canvas, 0, 0, half.width, half.height);
    canvas = half;
  }
  return canvas;
}

/** The cleaned logo in the colors of a look, ready to draw. */
export function makeArt(logo, look, blend) {
  const k = Math.min(640 / logo.width, 300 / logo.height);
  const { face, shadow } = dressLogo(logo, look, blend);
  const width = logo.width * k;
  return {
    face: toCanvas(face, logo, width),
    shadow: toCanvas(shadow, logo, width),
    width,
    height: logo.height * k,
  };
}

/* ---------- drawing ---------- */
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (from, to, t) => {
  const x = clamp((t - from) / (to - from));
  return x * x * x * (x * (6 * x - 15) + 10);
};
const easeOut = (x) => 1 - (1 - clamp(x)) ** 4;
const spring = (t, from, size, speed, damping) =>
  t < from ? 0 : size * Math.exp(-damping * (t - from)) * Math.sin((t - from) * speed * 2 * Math.PI);

/** Draws the logo as it looks at `t` seconds, on a 1080 × 1920 canvas. */
export function drawLogo(context, art, { size, shadow, tilt }, t) {
  const scale = Math.max(0, smooth(LOGO_FROM, LOGO_FROM + 0.24, t) + spring(t, LOGO_FROM + 0.15, 0.22, 2, 6));
  if (!art || t < LOGO_FROM || !scale) return;
  const depth = shadow ? 8 * easeOut((t - LOGO_FROM - 0.42) / 0.5) : 0;
  const swing = (1 - easeOut((t - LOGO_FROM) / 0.75)) * -16;
  const w = (art.width * size) / 100;
  const h = (art.height * size) / 100;

  context.save();
  context.imageSmoothingQuality = "high";
  context.translate(WIDTH / 2 + depth / 2, 226);
  context.rotate((tilt ? TILT : 0) + (swing * Math.PI) / 180);
  context.scale(scale, scale);
  if (depth > 0.05) context.drawImage(art.shadow, -w / 2 - depth, -h / 2 + depth * 0.85, w, h);
  context.drawImage(art.face, -w / 2, -h / 2, w, h);
  context.restore();
}

/* ---------- files to keep ---------- */
/** The last scene with the logo, as a PNG. */
export async function makePicture({ look, art, options }) {
  const [canvas, context] = newCanvas(WIDTH, HEIGHT);
  context.drawImage(await loadImage(stillFile(look)), 0, 0, WIDTH, HEIGHT);
  drawLogo(context, art, options, STILL);
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The picture could not be made."))), "image/png")
  );
}

/** The logo as a small PNG, to send with the form. */
export async function logoPng({ data, width, height }, max = 900, limit = 5e5) {
  const scale = Math.min(1, max / Math.max(width, height));
  const [full, fullContext] = newCanvas(width, height);
  fullContext.putImageData(new ImageData(data, width, height), 0, 0);
  const [canvas, context] = newCanvas(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)));
  context.drawImage(full, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  return blob?.size > limit && max > 200 ? logoPng({ data, width, height }, max / 2, limit) : blob;
}

/**
 * The whole video with the logo, as { blob, silent }. Null when this browser can't make one.
 * `width` is 1080, or 720 for a copy small enough to attach to an email.
 */
export async function makeVideo({ look, art, options, width = WIDTH, bitrate = BITRATE, onProgress }) {
  const answer = await fetch(videoFile(look));
  if (!answer.ok) throw new Error(`The video could not be loaded (${answer.status}).`);
  const source = readMp4(await answer.arrayBuffer());
  if (!(await canRead(source.video))) return null;

  // Phones that can't make 60 frames a second get 30.
  for (const fps of width < WIDTH ? [30] : [60, 30]) {
    const frames = openFrames(source.video);
    let frame = null;
    try {
      const paint = async (context, t) => {
        // Move on to the picture that is on screen at this moment.
        while (!frame || frame.timestamp < t * 1e6 - 5000) {
          const next = await frames.next();
          if (!next) break;
          frame?.close();
          frame = next;
        }
        context.setTransform(width / WIDTH, 0, 0, width / WIDTH, 0, 0);
        if (frame) context.drawImage(frame, 0, 0, WIDTH, HEIGHT);
        drawLogo(context, art, options, t);
      };
      const result = await encodeVideo({
        paint,
        duration: DURATION,
        track: source.audio,
        width,
        bitrate,
        fps,
        onProgress,
      });
      if (result) return result;
    } finally {
      frame?.close();
      frames.close();
    }
  }
  return null;
}
