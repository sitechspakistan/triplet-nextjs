"use client";

import { useEffect, useRef, useState } from "react";
import useDelivery from "@/components/campaign/useDelivery";
import Button from "@/components/ui/Button";
import { CAMPAIGN, LIMITS, TEMPLATES } from "@/data/christmas-gift";
import { cx } from "@/lib/cx";
import { EMAIL_PATTERN, FormStatus, Honeypot } from "./FormParts";
import Outcome from "./Outcome";
import Preview from "./Preview";
import TemplatePicker from "./TemplatePicker";
import useEngine, { VIDEO_FONTS } from "./useEngine";
import s from "./ChristmasGift.module.css";

const SITE_PATTERN = /^[^\s]+\.[^\s.]{2,}$/;
const END_CARD = 11.2;

// For the copy attached to the email, when no video storage is connected.
const EMAIL_BITRATES = [2.2e6, 1.5e6, 1e6];

const STEPS = ["Pick your video", "Add your brand", "Where should we send it?"];
const STEP_FIELDS = [[], ["company", "website", "logo", "brief"], ["name", "email"]];

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

/**
 * The whole tool: three short steps beside a live preview. The finished video is
 * sent to us, never downloaded, and each browser gets one. `storage` says
 * whether Vercel Blob is connected.
 *
 * `workshop` is our own version (/christmas-gift/workshop): details filled in from
 * the lead email, no limit, and a full-quality download instead of sending.
 */
export default function ChristmasGift({ workshop = false, storage = false, bookHref = "/book-a-meeting", initial }) {
  const engine = useEngine();
  const delivery = useDelivery({ campaign: CAMPAIGN, engine, storage, workshop, emailBitrates: EMAIL_BITRATES });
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
  const form = useRef(null);
  const moved = useRef(false);
  const idea = useRef(0);

  const { busy } = delivery;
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
      delivery.remake();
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
    delivery.start();
    await engine.loadFonts(VIDEO_FONTS, `${details.company}${details.website}${details.brief}`);
    if (workshop) {
      setErrors({ form: await delivery.download(details) });
      return;
    }
    const nickname = form.current.elements.nickname.value;
    await delivery.send(details, { ...person, nickname }, engine.logoFile);
  }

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

      {delivery.waiting || delivery.limited ? (
        <Outcome delivery={delivery} email={person.email} bookHref={bookHref} />
      ) : (
        <form ref={form} className={s.card} onSubmit={handleSubmit} noValidate aria-label="Make your Christmas video">
          <Honeypot />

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
                visitor.
              </p>
            </div>
          )}

          <FormStatus delivery={delivery} problem={errors.form} />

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
