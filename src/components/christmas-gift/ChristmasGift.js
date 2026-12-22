"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { uploadPresigned } from "@vercel/blob/client";
import Button from "@/components/ui/Button";
import { DELIVERY_MINUTES, LIMITS, LIMIT_COOKIE, TEMPLATES } from "@/data/christmas-gift";
import { cx } from "@/lib/cx";
import { LimitReached, OnItsWay } from "./Outcome";
import Preview from "./Preview";
import TemplatePicker from "./TemplatePicker";
import useEngine, { VIDEO_FONTS } from "./useEngine";
import s from "./ChristmasGift.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SITE_PATTERN = /^[^\s]+\.[^\s.]{2,}$/;
const END_CARD = 11.2;

// With video storage connected, the video is made in full quality and uploaded there.
// Without it, the video travels through our host, which takes about 4.5 MB per request, so
// that copy is 720p and is made again at a lower bitrate if it still comes out too large.
const STORAGE_BITRATE = 9e6;
const EMAIL_BITRATES = [2.2e6, 1.5e6, 1e6];
const EMAIL_MAX_BYTES = 3.6e6;

// Off-screen field that only bots fill in; the API ignores those submissions.
const HONEYPOT = { position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 };

const BUSY_TEXT = {
  making: "Making your video. Please keep this page open.",
  uploading: "Sending your video to Santa. Please keep this page open.",
  sending: "Almost done…",
};

const STEPS = ["Pick your video", "Add your brand", "Where should we send it?"];
const STEP_FIELDS = [[], ["company", "website", "logo", "brief"], ["name", "email"]];

const everySecond = (update) => {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
};
/** Current time in seconds; 0 until the page has loaded in the browser. */
const useNow = () =>
  useSyncExternalStore(
    everySecond,
    () => Math.floor(Date.now() / 1000),
    () => 0
  );

/** When this browser sent its video (seconds), or null if it hasn't. */
function sentBefore() {
  const cookie = document.cookie.split("; ").find((c) => c.startsWith(`${LIMIT_COOKIE}=`));
  return cookie ? Number(cookie.split("=")[1]) / 1000 || 0 : null;
}

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

async function videoForEmail(engine, details, onProgress) {
  try {
    for (const bitrate of EMAIL_BITRATES) {
      const video = await engine.makeVideo(details, { width: 720, bitrate, onProgress });
      if (!video || video.blob.size <= EMAIL_MAX_BYTES) return video;
    }
  } catch (error) {
    console.error("The video could not be made here:", error);
  }
  // We still get the details and make it ourselves.
  return null;
}

/** Makes the full-quality video and uploads it to our storage. Null when any part fails. */
async function videoInStorage(engine, details, onProgress, onUpload) {
  try {
    const video = await engine.makeVideo(details, { bitrate: STORAGE_BITRATE, onProgress });
    if (!video) return null;
    onUpload();
    const slug =
      details.company
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "video";
    const { url } = await uploadPresigned(`christmas-gift/${slug}.mp4`, video.blob, {
      access: "public",
      contentType: "video/mp4",
      handleUploadUrl: "/api/christmas-gift/upload",
      onUploadProgress: ({ percentage }) => onProgress(percentage / 100),
    });
    return { url, silent: video.silent };
  } catch (error) {
    console.error("The video could not be uploaded:", error);
    return null;
  }
}

/**
 * The whole tool: three short steps beside a live preview. The finished video is
 * sent to us, never downloaded, and each browser gets one. `storage` says
 * whether Vercel Blob is connected.
 *
 * `workshop` is our own version (/christmas-gift/workshop): details filled in from
 * the lead email, no limit, and a full-quality download instead of sending.
 */
export default function ChristmasGift({ workshop = false, storage = false, initial }) {
  const engine = useEngine();
  const now = useNow();
  const [step, setStep] = useState(workshop ? 1 : 0);
  const [details, setDetails] = useState({
    template: TEMPLATES[0].id,
    company: "",
    website: "",
    brief: "",
    ...initial,
  });
  const [person, setPerson] = useState({ name: "", email: "" });
  const [logo, setLogo] = useState(null); // { name, src }
  const [errors, setErrors] = useState({});
  const [cue, setCue] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | making | uploading | sending | sent | failed | limit
  const [sentAt, setSentAt] = useState(null);
  const form = useRef(null);
  const moved = useRef(false);
  const made = useRef(null); // the last video, so a failed send doesn't make it twice
  const idea = useRef(0);

  const busy = ["making", "uploading", "sending"].includes(status);
  const template = TEMPLATES.find(({ id }) => id === details.template) ?? TEMPLATES[0];

  // Move the keyboard to the new step, but not when the page first loads.
  useEffect(() => {
    if (moved.current) form.current?.querySelector("[data-step-title]")?.focus();
    moved.current = false;
  }, [step]);

  const change = (key, value) => {
    setDetails((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
    if (key === "brief") setCue({ t: engine?.briefMoment(value) ?? 2.4 });
    else if (key === "template") setCue({ t: 7.9 });
    else setCue({ t: END_CARD });
  };
  const changePerson = (key, value) => {
    setPerson((p) => ({ ...p, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  async function pickLogo(event) {
    const file = event.target.files[0];
    if (!file || !engine) return;
    try {
      const src = await readAsDataUrl(file);
      if (!(await engine.setLogo(src))) throw new Error("Not an image");
      setLogo({ name: file.name, src });
      setErrors((e) => ({ ...e, logo: "" }));
      made.current = null;
      setCue({ t: END_CARD });
    } catch {
      setErrors((e) => ({ ...e, logo: "That file couldn't be opened. Try a PNG, SVG or JPG." }));
    }
  }

  function suggest() {
    const text = template.ideas[idea.current % template.ideas.length];
    idea.current += 1;
    change("brief", text);
  }

  const problem = {
    company: () => !details.company.trim() && "Add your company name.",
    website: () => !SITE_PATTERN.test(details.website.trim()) && "Add your website, like example.com.",
    logo: () => !logo && "Upload your logo.",
    brief: () => !details.brief.trim() && "Write a short message, or let us suggest one.",
    name: () => !person.name.trim() && "Add your name.",
    email: () => !EMAIL_PATTERN.test(person.email.trim()) && "Add a valid email, so we can send your video.",
  };

  /** Checks one step's fields and moves to the first one that needs attention. */
  function valid(which) {
    const found = STEP_FIELDS[which].map((key) => [key, problem[key]()]).filter(([, text]) => text);
    setErrors(Object.fromEntries(found));
    if (found.length) form.current.elements[found[0][0]].focus();
    return !found.length;
  }

  function goTo(next) {
    moved.current = true;
    setStep(next);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy || !valid(step)) return;
    if (!workshop && step < STEPS.length - 1) {
      goTo(step + 1);
      return;
    }
    if (!engine) {
      setErrors({ form: "The studio is still loading. Please try again in a moment." });
      return;
    }

    setErrors({});
    setProgress(0);
    setStatus("making");
    await engine.loadFonts(VIDEO_FONTS, `${details.company}${details.website}${details.brief}`);
    if (workshop) await download();
    else await send();
  }

  function startUpload() {
    setProgress(0);
    setStatus("uploading");
  }

  async function send() {
    const key = JSON.stringify(details);
    if (made.current?.key !== key) {
      let video = storage && (await videoInStorage(engine, details, setProgress, startUpload));
      if (!video) {
        setProgress(0);
        setStatus("making");
        video = await videoForEmail(engine, details, setProgress);
      }
      made.current = { key, video };
    }
    const { video } = made.current;

    setStatus("sending");
    try {
      const body = new FormData();
      for (const [name, value] of Object.entries({ ...details, ...person })) body.append(name, value);
      body.append("nickname", form.current.elements.nickname.value);
      body.append("page", location.pathname + location.search);
      const logoPng = await engine.logoFile();
      if (logoPng) body.append("logo", logoPng, "logo.png");
      if (video) {
        if (video.url) body.append("videoUrl", video.url);
        else body.append("video", video.blob, "video.mp4");
        body.append("silent", video.silent ? "yes" : "no");
      }

      const res = await fetch("/api/christmas-gift", { method: "POST", body });
      if (res.ok) {
        window.dataLayer?.push({ event: "christmas_gift_lead", template: details.template });
        setSentAt(Math.floor(Date.now() / 1000));
        setStatus("sent");
      } else {
        setStatus(res.status === 429 ? "limit" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  async function download() {
    try {
      const video = await engine.makeVideo(details, { onProgress: setProgress });
      if (!video) throw new Error("No H.264 encoder");
      const url = URL.createObjectURL(video.blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${
        details.company
          .trim()
          .toLowerCase()
          .replace(/[^\p{L}\p{N}]+/gu, "-") || "my"
      }-christmas-video.mp4`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      setStatus("idle");
      if (video.silent) setErrors({ form: "This browser couldn't add the music. Use Chrome on a computer." });
    } catch (error) {
      console.error(error);
      setStatus("idle");
      setErrors({ form: "The video couldn't be made here. Use Chrome on a computer." });
    }
  }

  // After sending: the countdown first, then the limit message on later visits.
  const previous = !workshop && now ? sentBefore() : null;
  const since = sentAt ?? previous;
  const left = since === null ? 0 : Math.max(0, since + DELIVERY_MINUTES * 60 - now);
  const waiting = sentAt !== null || (previous !== null && left > 0);
  const limited = !waiting && !busy && (status === "limit" || previous !== null);

  /** Shared props of a text field, with its error message. */
  const field = (key, value, onChange) => ({
    name: key,
    value,
    maxLength: LIMITS[key],
    disabled: busy,
    onChange: (e) => onChange(key, e.target.value),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const error = (key) =>
    errors[key] && (
      <span id={`${key}-error`} className={s.error}>
        {errors[key]}
      </span>
    );

  return (
    <div className={s.studio}>
      <Preview engine={engine} details={details} cue={cue} paused={busy} />

      {waiting || limited ? (
        <div className={s.card} role="status">
          {waiting ? <OnItsWay left={Math.min(left, DELIVERY_MINUTES * 60)} email={person.email} /> : <LimitReached />}
        </div>
      ) : (
        <form ref={form} className={s.card} onSubmit={handleSubmit} noValidate aria-label="Make your Christmas video">
          <input name="nickname" tabIndex={-1} autoComplete="off" aria-hidden="true" style={HONEYPOT} />

          {!workshop && (
            <ol className={s.progress} aria-label={`Step ${step + 1} of ${STEPS.length}`}>
              {STEPS.map((title, i) => (
                <li key={title} className={cx(i <= step && s.reached)} />
              ))}
            </ol>
          )}
          <h2 className={s.stepTitle} tabIndex={-1} data-step-title>
            {workshop ? "Make the full-quality video" : STEPS[step]}
          </h2>

          {(step === 0 || workshop) && (
            <TemplatePicker
              engine={engine}
              value={details.template}
              onChange={(id) => !busy && change("template", id)}
            />
          )}

          {step === 1 && (
            <div className={s.fields}>
              <label>
                Company name
                <input {...field("company", details.company, change)} autoComplete="organization" />
                {error("company")}
              </label>
              <label>
                Website
                <input
                  {...field("website", details.website, change)}
                  inputMode="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  autoComplete="url"
                  placeholder="yourcompany.com"
                />
                {error("website")}
              </label>
              <label className={s.full}>
                Logo
                <span className={cx(s.file, errors.logo && s.fileError)}>
                  {/* A data URL of the visitor's own file, so next/image has nothing to optimise. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {logo && <img src={logo.src} alt="" />}
                  <span>{logo?.name ?? "Choose a PNG, SVG or JPG"}</span>
                  <input
                    name="logo"
                    type="file"
                    accept="image/png,image/svg+xml,image/jpeg,image/webp"
                    disabled={busy || !engine}
                    onChange={pickLogo}
                    aria-invalid={Boolean(errors.logo)}
                    aria-describedby={errors.logo ? "logo-error" : undefined}
                  />
                </span>
                {error("logo")}
              </label>
              <div className={s.full}>
                <div className={s.briefTop}>
                  <label htmlFor="santa-brief">Your message</label>
                  <button type="button" className={s.suggest} onClick={suggest} disabled={busy}>
                    Suggest one for me
                  </button>
                </div>
                <textarea
                  id="santa-brief"
                  {...field("brief", details.brief, change)}
                  placeholder="Two or three short sentences work best."
                />
                <span className={s.hint}>
                  These words appear in your video. {details.brief.length} / {LIMITS.brief}
                </span>
                {error("brief")}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={s.fields}>
              <label className={s.full}>
                Your name
                <input {...field("name", person.name, changePerson)} autoComplete="name" />
                {error("name")}
              </label>
              <label className={s.full}>
                Email
                <input
                  {...field("email", person.email, changePerson)}
                  maxLength={254}
                  type="email"
                  autoComplete="email"
                />
                {error("email")}
              </label>
              <p className={cx(s.full, s.hint)}>
                We&rsquo;ll use your details to send the video and may get in touch about it. One free video per
                visitor; a cookie remembers that you&rsquo;ve had yours.
              </p>
            </div>
          )}

          {busy && (
            <div className={s.making} role="status">
              <progress max="1" value={status === "sending" ? undefined : progress} aria-label="Video progress" />
              <p>{BUSY_TEXT[status]}</p>
            </div>
          )}
          {errors.form && (
            <p className={s.error} role="alert">
              {errors.form}
            </p>
          )}
          {status === "failed" && (
            <p className={s.error} role="alert">
              We couldn&rsquo;t send your video. Please check your connection and try again.
            </p>
          )}

          <div className={s.actions}>
            {!workshop && step > 0 && (
              <Button onClick={() => goTo(step - 1)} disabled={busy}>
                Back
              </Button>
            )}
            <Button type="submit" variant="hot" disabled={busy}>
              {workshop ? "Download in full quality" : step < STEPS.length - 1 ? "Next" : "Send my free video"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
