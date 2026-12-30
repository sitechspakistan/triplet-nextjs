// Turns drawn frames and a music track into an MP4 (H.264 + AAC), in the visitor's browser.
// Shared by the New Year and Christmas video engines.
const AUDIO_BITRATE = 128000;

/** The track as an AudioBuffer, or null when it can't be loaded. */
async function decode(url) {
  try {
    const raw = await (await fetch(url)).arrayBuffer();
    return await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(raw);
  } catch (error) {
    console.warn("The music could not be loaded; the video will be silent.", error);
    return null;
  }
}

const tracks = new Map();
export async function loadMusic(url) {
  if (!tracks.get(url)) tracks.set(url, await decode(url));
  return tracks.get(url);
}

async function videoConfig(width, height, bitrate, fps) {
  if (!window.VideoEncoder) return null;
  const codecs = width > 720 ? ["avc1.640032", "avc1.640028"] : ["avc1.64001f", "avc1.4d401f", "avc1.42001f"];
  for (const codec of codecs) {
    const config = { codec, width, height, bitrate, framerate: fps, avc: { format: "avc" } };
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
 * H.264 encoder. `paint(context, seconds)` draws one frame, `duration` is in seconds and
 * `music` comes from loadMusic. `width` is 720 or 1080; the height follows (9:16).
 * `track` ({ samples, description }) is sound that is already AAC, 48 kHz stereo. It is
 * copied as it is, so it also works in browsers that can't encode sound. `fps` is 30 or 60.
 */
export async function encodeVideo({ paint, duration, music, track, width, bitrate, fps = 30, onProgress = () => {} }) {
  const height = (width * 16) / 9,
    config = await videoConfig(width, height, bitrate, fps);
  if (!config) return null;
  const frames = Math.round(duration * fps);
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
  for (let i = 0; i < frames; i++) {
    await paint(context, i / fps);
    const frame = new VideoFrame(canvas, { timestamp: Math.round((i * 1e6) / fps), duration: Math.round(1e6 / fps) });
    encoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
    frame.close();
    if (err) throw err;
    while (encoder.encodeQueueSize > 6 && !err) await new Promise((r) => setTimeout(r, 4));
    if (i % 6 === 0) {
      onProgress(i / frames);
      await new Promise((r) => setTimeout(r));
    }
  }
  await encoder.flush();
  if (err || !avcC) throw err ?? Error("The encoder returned no video.");
  encoder.close();

  const audio = { codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: AUDIO_BITRATE };
  if (track) {
    for (const d of track.samples) A.push({ d, key: true });
    asc = track.description;
  }
  let silent = !track && (!music || !window.AudioEncoder);
  if (!track && !silent)
    silent = !(await AudioEncoder.isConfigSupported(audio).catch(() => ({ supported: false }))).supported;
  if (!track && !silent) {
    const ae = new AudioEncoder({
      output: (c, m) => {
        if (m?.decoderConfig?.description) asc = new Uint8Array(m.decoderConfig.description);
        take(A, c, true);
      },
      error: fail,
    });
    ae.configure(audio);
    const N = Math.round(48000 * duration),
      left = music.getChannelData(0),
      right = music.getChannelData(music.numberOfChannels > 1 ? 1 : 0),
      cut = left.length > N + 4800;
    for (let p = 0; p < N; p += 4800) {
      const b = new Float32Array(9600);
      // Fade the last second when the track is longer than the video.
      for (let j = 0; j < 4800; j++) {
        const f = cut ? Math.min(1, Math.max(0, (N - p - j) / 48000)) : 1;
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
  return { blob: mux(V, A, avcC, asc, width, height, duration, fps), silent };
}

// Packs the encoded video and audio into one MP4 file.
function mux(V, A, avcC, asc, W, H, duration, fps) {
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
    ms = Math.round(duration * 1000);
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
  const step = 15360 / fps; // length of one frame, in 1/15360 s
  const traks = [
    trak(
      1,
      true,
      15360,
      V.length * step,
      stbl(
        avc1,
        V,
        vo,
        step,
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
