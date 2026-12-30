"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import localFont from "next/font/local";
import useDelivery from "@/components/campaign/useDelivery";
import { BLENDS, CAMPAIGN, LOOKS } from "@/data/new-year";
import { cx } from "@/lib/cx";
import { cleanLogo, logoPng, makeArt, makePicture, makeVideo, readLogo } from "@/lib/new-year/engine";
import { bestLook } from "@/lib/new-year/logo";
import Preview from "./Preview";
import SendForm, { Outcome } from "./SendForm";
import s from "./Create.module.css";

// The lettering and text font of the video's own design, used only on this page.
const lettering = localFont({
  src: [{ path: "../../fonts/grand-hotel-400.woff2", weight: "400" }],
  variable: "--font-lettering",
  display: "swap",
});
const text = localFont({
  src: [{ path: "../../fonts/outfit.woff2", weight: "400 600" }],
  variable: "--font-outfit",
  display: "swap",
});

const LOGO_TYPES = ["image/png", "image/svg+xml", "image/jpeg", "image/webp"];
const HINT = "Making the video takes a moment. Keep this tab open until it's in your downloads.";
const TRY_CHROME = "Please try again in an up-to-date Chrome, Edge or Safari.";

function save(file) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/**
 * The New Year video tool: pick a look, add a logo, then leave a name and email. The video is
 * made in the browser, sent to us and emailed to the visitor a few minutes later, one each.
 * The page takes on the colors of the look. `initialLook` is a look's id, and `storage` says
 * whether Vercel Blob is connected.
 *
 * `workshop` is our own version (/new-year/workshop): no limit, and downloads instead of sending.
 */
export default function VideoMaker({ title, lead, initialLook, storage = false, workshop = false }) {
  const [lookId, setLookId] = useState(initialLook ?? LOOKS[0].id);
  const [sample, setSample] = useState(null); // our own logo, until they add theirs
  const [logo, setLogo] = useState(null); // { id, name, pixels }
  const [removeBackground, setRemoveBackground] = useState(true);
  const [blend, setBlend] = useState(BLENDS[0].id);
  const [size, setSize] = useState(100);
  const [shadow, setShadow] = useState(true);
  const [tilt, setTilt] = useState(true);
  const [making, setMaking] = useState(null); // null | "video" | "picture"
  const [progress, setProgress] = useState(0);
  const [sentTo, setSentTo] = useState("");
  const [logoError, setLogoError] = useState("");
  const [status, setStatus] = useState(HINT);
  const [muted, setMuted] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);
  const mini = useRef(null);

  useEffect(() => {
    let gone = false;
    readLogo("/new-year/sample-logo.png")
      .then((pixels) => !gone && setSample(pixels))
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, []);

  const look = LOOKS.find(({ id }) => id === lookId);
  const pixels = logo?.pixels ?? sample;
  const cleaned = useMemo(() => pixels && cleanLogo(pixels, removeBackground), [pixels, removeBackground]);
  const art = useMemo(() => cleaned && makeArt(cleaned, look, blend), [cleaned, look, blend]);
  const options = useMemo(() => ({ size, shadow, tilt }), [size, shadow, tilt]);
  const suggested = useMemo(() => (logo && cleaned ? bestLook(cleaned, LOOKS) : null), [logo, cleaned]);

  // The small picture of the logo in the upload box.
  useEffect(() => {
    const canvas = mini.current;
    if (!canvas) return; // the form is gone once the video was sent
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (!art) return;
    const k = Math.min(330 / art.width, 196 / art.height);
    const [w, h] = [art.width * k, art.height * k];
    context.imageSmoothingQuality = "high";
    context.drawImage(art.face, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  }, [art]);

  const work = { look, art, options };
  const delivery = useDelivery({
    campaign: CAMPAIGN,
    engine: { makeVideo: (_, settings) => makeVideo({ ...work, ...settings }) },
    storage,
    workshop,
  });
  const over = delivery.waiting || delivery.limited;
  const busy = Boolean(making) || delivery.busy;

  async function takeLogo(file) {
    if (!file || busy || over) return;
    if (!LOGO_TYPES.includes(file.type)) {
      setLogoError("Please use a PNG, SVG, JPG or WebP image.");
      return;
    }
    try {
      const picked = await readLogo(file);
      if (!cleanLogo(picked, true)) {
        setLogoError("That image looks empty. Please try another file.");
        return;
      }
      setLogo({ id: Date.now(), name: file.name, pixels: picked });
      setRemoveBackground(true);
      setLogoError("");
      setStatus(HINT);
    } catch {
      setLogoError("That file could not be opened. Please use a PNG, SVG, JPG or WebP image.");
    }
  }

  /** Whether a logo was added; if not, says so and goes back to the upload box. */
  function hasLogo() {
    if (logo) return true;
    setLogoError("Add your logo first.");
    fileInput.current.focus();
    return false;
  }

  async function send(person) {
    if (busy || !hasLogo()) return;
    setSentTo(person.email);
    // Also tells the hook when something changed, so a second try makes the video again.
    const details = { template: look.id, blend, size, shadow, tilt, removeBackground, logoId: logo.id };
    await delivery.send(details, person, () => logoPng(logo.pixels));
  }

  /** Workshop only: saves the video or its last scene. */
  async function make(kind) {
    if (busy || !hasLogo()) return;
    setProgress(0);
    setMaking(kind);
    setStatus(kind === "video" ? "Making your video. Keep this tab open." : "Making your picture.");
    try {
      const blob =
        kind === "video" ? (await makeVideo({ ...work, onProgress: setProgress }))?.blob : await makePicture(work);
      if (!blob) {
        setStatus(`This browser can't make the video. ${TRY_CHROME}`);
        return;
      }
      const name = `happy-new-year-2027-${look.id}.${kind === "video" ? "mp4" : "png"}`;
      save(new File([blob], name, { type: blob.type }));
      setStatus(`${kind === "video" ? "Video" : "Picture"} saved to your downloads.`);
    } catch (problem) {
      console.error("[new-year]", problem);
      setStatus(`That didn't work. ${TRY_CHROME}`);
    } finally {
      setMaking(null);
    }
  }

  const checkbox = (label, checked, onChange) => (
    <label>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );

  const { bg, accent, highlight } = look.colors;
  return (
    <div
      className={cx(s.page, lettering.variable, text.variable)}
      style={{ "--b": accent, "--c": highlight, "--bg": bg, "--deep": look.deep }}
      // A logo can be dropped anywhere on the page.
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        takeLogo(e.dataTransfer.files[0]);
      }}
    >
      <div className={s.wrap}>
        <header className={s.head}>
          <h1>{title}</h1>
          <p>{lead}</p>
        </header>

        <Preview look={look} art={art} options={options} paused={busy} muted={muted} onMute={() => setMuted(!muted)} />

        {over ? (
          <div className={s.controls}>
            <Outcome delivery={delivery} email={sentTo} />
          </div>
        ) : (
          <div className={s.controls}>
            <section inert={busy} aria-labelledby="theme-title">
              <h2 id="theme-title">Color theme</h2>
              <div className={s.themes} role="radiogroup" aria-labelledby="theme-title">
                {LOOKS.map(({ id, name }) => (
                  <label key={id} className={s.theme}>
                    <input type="radio" name="look" value={id} checked={id === lookId} onChange={() => setLookId(id)} />
                    <Image src={`/new-year/${id}-thumb.jpg`} alt="" width={340} height={491} sizes="180px" />
                    <b>{name}</b>
                    {id === suggested && <span className={s.tag}>Best match</span>}
                  </label>
                ))}
              </div>
            </section>

            <section inert={busy} aria-labelledby="logo-title">
              <h2 id="logo-title">Your logo</h2>
              <label className={cx(s.drop, dragging && s.over)}>
                <input
                  ref={fileInput}
                  type="file"
                  accept={LOGO_TYPES.join(",")}
                  onChange={(e) => {
                    takeLogo(e.target.files[0]);
                    e.target.value = ""; // so the same file can be chosen again
                  }}
                  aria-invalid={Boolean(logoError)}
                  aria-describedby={logoError ? "logo-error" : undefined}
                />
                <canvas ref={mini} width={354} height={216} />
                <span>
                  <strong>{logo?.name ?? "Choose a logo or drop it here"}</strong>
                  <small>
                    {logo
                      ? "Choose or drop another file to replace it."
                      : "PNG, SVG, JPG or WebP. A plain background is removed for you."}
                  </small>
                </span>
              </label>
              {logoError && (
                <p id="logo-error" className={s.error} role="alert">
                  {logoError}
                </p>
              )}
              <fieldset className={s.blends}>
                <legend>How the logo blends in</legend>
                <div className={s.opts}>
                  {BLENDS.map(({ id, name, text: note }) => (
                    <label key={id}>
                      <input
                        type="radio"
                        name="blend"
                        value={id}
                        checked={id === blend}
                        onChange={() => setBlend(id)}
                      />
                      {name}
                      <small>{note}</small>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className={s.row}>
                <label>
                  Size
                  <input
                    type="range"
                    min="50"
                    max="130"
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                  />
                </label>
                {checkbox("Color shadow", shadow, setShadow)}
                {checkbox("Tilt with the text", tilt, setTilt)}
                {checkbox("Remove background", removeBackground, setRemoveBackground)}
                {logo && (
                  <button type="button" className={s.link} onClick={() => setLogo(null)}>
                    Use the sample logo
                  </button>
                )}
              </div>
            </section>

            {workshop ? (
              <section aria-labelledby="download-title">
                <h2 id="download-title">Download</h2>
                <div className={s.go}>
                  <button type="button" className={s.main} onClick={() => make("video")} disabled={busy}>
                    Download video
                  </button>
                  <button type="button" onClick={() => make("picture")} disabled={busy}>
                    Download end picture
                  </button>
                </div>
                {making === "video" && <progress max="1" value={progress} aria-label="Video progress" />}
                <p className={s.status} role="status">
                  {status}
                </p>
              </section>
            ) : (
              <section aria-labelledby="send-title">
                <h2 id="send-title">Where should we send it?</h2>
                <SendForm delivery={delivery} onSend={send} />
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
