// Reads our own New Year MP4 files (public/new-year) in the browser: hands out the picture
// frame by frame, and the sound as it is stored. Only covers what those files use: one H.264
// and one AAC track, with the index in front.

const text = (view, at) => String.fromCharCode(...new Uint8Array(view.buffer, view.byteOffset + at, 4));

/** The boxes between two positions, as [{ type, start, end }]. `start` is after the box header. */
function boxes(view, start, end) {
  const list = [];
  for (let at = start; at + 8 <= end;) {
    const size = view.getUint32(at);
    if (size < 8) break;
    list.push({ type: text(view, at + 4), start: at + 8, end: at + size });
    at += size;
  }
  return list;
}

/** Follows box names downwards, e.g. "mdia/minf/stbl". */
function find(view, parent, path) {
  let box = parent;
  for (const name of path.split("/")) {
    box = boxes(view, box.start, box.end).find(({ type }) => type === name);
    if (!box) return undefined;
  }
  return box;
}

/** The numbers of a table box: `skip` bytes, a row count, then rows of `columns` numbers. */
function table(view, box, columns, skip = 4) {
  const count = view.getUint32(box.start + skip);
  return Array.from({ length: count }, (_, row) =>
    Array.from({ length: columns }, (__, column) => view.getInt32(box.start + skip + 4 + (row * columns + column) * 4))
  );
}

/** Turns [[count, value], …] into one value per sample. */
const spread = (rows) => rows.flatMap(([count, value]) => Array(count).fill(value));

/** The settings an AAC decoder needs, from inside the "esds" box. */
function audioSettings(view, box) {
  let at = box.start + 4;
  while (at < box.end) {
    const tag = view.getUint8(at++);
    let size = 0,
      byte;
    do {
      byte = view.getUint8(at++);
      size = (size << 7) | (byte & 127);
    } while (byte & 128);
    if (tag === 5) return new Uint8Array(view.buffer, view.byteOffset + at, size);
    // Tags 3 and 4 hold further ones after a few fixed bytes.
    at += tag === 3 ? 3 : tag === 4 ? 13 : size;
  }
  throw new Error("The video has no sound settings.");
}

function readTrack(view, trak) {
  const stbl = find(view, trak, "mdia/minf/stbl");
  const get = (name) => find(view, stbl, name);
  const mdhd = find(view, trak, "mdia/mdhd");
  const scale = view.getUint32(mdhd.start + 12);

  const sizes = table(view, get("stsz"), 1, 8).flat();
  const offsets = table(view, get("stco"), 1).flat();
  const runs = table(view, get("stsc"), 3); // [first chunk, samples per chunk, …]
  const samples = [];
  offsets.forEach((offset, chunk) => {
    const [, count] = runs.findLast(([first]) => first <= chunk + 1);
    let at = offset;
    for (let i = 0; i < count; i++) {
      const size = sizes[samples.length];
      samples.push(new Uint8Array(view.buffer, view.byteOffset + at, size));
      at += size;
    }
  });
  return { samples, scale, get };
}

/**
 * Takes an MP4 (ArrayBuffer) apart: { video: { config, chunks }, audio: { samples,
 * description } }. Times are in microseconds, starting at 0.
 */
export function readMp4(buffer) {
  const view = new DataView(buffer);
  const moov = find(view, { start: 0, end: view.byteLength }, "moov");
  const traks = boxes(view, moov.start, moov.end).filter(({ type }) => type === "trak");
  const track = (kind) =>
    readTrack(
      view,
      traks.find((trak) => text(view, find(view, trak, "mdia/hdlr").start + 8) === kind)
    );

  const picture = track("vide");
  const sound = track("soun");

  /** The first (only) format entry of a track, and the boxes behind its fixed part. */
  const inside = (box, name, fixed) => {
    const [entry] = boxes(view, box.start + 8, box.end);
    return find(view, { start: entry.start + fixed, end: entry.end }, name);
  };
  const avcC = inside(picture.get("stsd"), "avcC", 78);
  const description = new Uint8Array(buffer, avcC.start, avcC.end - avcC.start);
  const hex = (byte) => byte.toString(16).padStart(2, "0");

  const durations = spread(table(view, picture.get("stts"), 2));
  const delays = picture.get("ctts") ? spread(table(view, picture.get("ctts"), 2)) : [];
  const keys = new Set(table(view, picture.get("stss"), 1).flat());
  let clock = 0;
  const shown = durations.map((duration, i) => {
    const time = clock + (delays[i] ?? 0);
    clock += duration;
    return time;
  });
  const first = Math.min(...shown);

  return {
    video: {
      config: { codec: `avc1.${[...description.slice(1, 4)].map(hex).join("")}`, description },
      chunks: picture.samples.map((data, i) => ({
        type: keys.has(i + 1) ? "key" : "delta",
        timestamp: Math.round(((shown[i] - first) * 1e6) / picture.scale),
        data,
      })),
    },
    // The first packet only warms up the decoder, so the sound starts with the second.
    audio: {
      samples: sound.samples.slice(1),
      description: audioSettings(view, inside(sound.get("stsd"), "esds", 28)),
    },
  };
}

/** Whether this browser can unpack the video. */
export async function canRead({ config }) {
  if (!window.VideoDecoder) return false;
  return (await VideoDecoder.isConfigSupported(config).catch(() => ({ supported: false }))).supported;
}

/** Hands out the pictures in order. `next()` resolves to a VideoFrame, or null at the end. */
export function openFrames({ config, chunks }) {
  const ready = [];
  let fed = 0,
    finished = false,
    problem,
    wake = () => {};
  const decoder = new VideoDecoder({
    output(frame) {
      ready.push(frame);
      wake();
    },
    error(error) {
      problem = error;
      wake();
    },
  });
  decoder.configure(config);

  return {
    async next() {
      while (!ready.length) {
        if (problem) throw problem;
        if (finished) return null;
        for (let i = 0; i < 4 && fed < chunks.length && decoder.decodeQueueSize < 8; i++) {
          decoder.decode(new EncodedVideoChunk(chunks[fed++]));
          if (fed === chunks.length) {
            decoder.flush().then(
              () => {
                finished = true;
                wake();
              },
              () => {} // reported by error() above, or closed early
            );
          }
        }
        await new Promise((resolve) => {
          wake = resolve;
          setTimeout(resolve, 20);
        });
      }
      return ready.shift();
    },
    close() {
      ready.forEach((frame) => frame.close());
      if (decoder.state !== "closed") decoder.close();
    },
  };
}
