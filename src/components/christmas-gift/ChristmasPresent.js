"use client";

import { useEffect, useRef, useState } from "react";
import useDelivery from "@/components/campaign/useDelivery";
import Button from "@/components/ui/Button";
import { CAMPAIGN, LIMITS } from "@/data/christmas-gift";
import { PRESENTS } from "@/data/free-christmas-present";
import { cx } from "@/lib/cx";
import ColorPicker from "./ColorPicker";
import { EMAIL_PATTERN, FormStatus, Honeypot } from "./FormParts";
import Outcome from "./Outcome";
import PresentPreview from "./PresentPreview";
import useLoaded from "./useLoaded";
import s from "./ChristmasGift.module.css";

// The video is 20 seconds, so an attached copy needs a lower bitrate to stay small enough.
const EMAIL_BITRATES = [1.15e6, 0.8e6];

const CHECKS = {
  company: (value) => !value && "Add your company name.",
  name: (value) => !value && "Add your name.",
  email: (value) => !EMAIL_PATTERN.test(value) && "Add a valid email, so we can send your video.",
};

async function loadEngine() {
  const engine = await import("@/lib/christmas-gift/present-engine");
  await engine.loadFont();
  return engine;
}

/** `value`, once it has stopped changing for a moment. */
function useSettled(value) {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), 250);
    return () => clearTimeout(timer);
  }, [value]);
  return settled;
}

/**
 * The short version of the free Christmas video: pick a color, then company name, name
 * and email. Props as in ChristmasGift; `workshop` leaves out the name and email.
 */
export default function ChristmasPresent({ workshop = false, storage = false, bookHref = "/book-a-meeting", initial }) {
  const engine = useLoaded(loadEngine);
  const delivery = useDelivery({ campaign: CAMPAIGN, engine, storage, workshop, emailBitrates: EMAIL_BITRATES });
  const [template, setTemplate] = useState(initial?.template ?? PRESENTS[0].id);
  const [values, setValues] = useState({ company: initial?.company ?? "", name: "", email: "" });
  const [errors, setErrors] = useState({});
  const form = useRef(null);
  const shownCompany = useSettled(values.company);
  const { busy } = delivery;

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    const trimmed = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
    const found = (workshop ? ["company"] : Object.keys(CHECKS))
      .map((key) => [key, CHECKS[key](trimmed[key])])
      .filter(([, text]) => text);
    if (found.length) {
      setErrors(Object.fromEntries(found));
      form.current.elements[found[0][0]].focus();
      return;
    }
    if (!engine) {
      setErrors({ form: "The studio is still loading. Please try again in a moment." });
      return;
    }

    setErrors({});
    const { company, name, email } = trimmed;
    const details = { template, company };
    if (workshop) setErrors({ form: await delivery.download(details) });
    else await delivery.send(details, { name, email, nickname: form.current.elements.nickname.value });
  }

  const field = (key, label, props) => (
    <label className={cx(key === "company" && s.full)}>
      {label}
      <input
        name={key}
        value={values[key]}
        maxLength={LIMITS[key]}
        disabled={busy}
        onChange={(e) => {
          const { value } = e.target;
          setValues((v) => ({ ...v, [key]: value }));
          setErrors((all) => ({ ...all, [key]: "" }));
        }}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        {...props}
      />
      {errors[key] && (
        <span id={`${key}-error`} className={s.error}>
          {errors[key]}
        </span>
      )}
    </label>
  );

  return (
    <div className={s.studio}>
      <PresentPreview engine={engine} template={template} company={shownCompany} paused={busy} />

      {delivery.waiting || delivery.limited ? (
        <Outcome delivery={delivery} email={values.email.trim()} bookHref={bookHref} />
      ) : (
        <form ref={form} className={s.card} onSubmit={handleSubmit} noValidate aria-label="Get your Christmas video">
          <Honeypot />
          <h2 className={s.stepTitle}>{workshop ? "Make the full-quality video" : "Pick your colors"}</h2>
          <ColorPicker
            engine={engine}
            company={shownCompany}
            value={template}
            onChange={(id) => !busy && setTemplate(id)}
          />
          <div className={s.fields}>
            {field("company", "Company name", { autoComplete: "organization" })}
            {!workshop && (
              <>
                {field("name", "Your name", { autoComplete: "name" })}
                {field("email", "Email", { type: "email", maxLength: 254, autoComplete: "email" })}
                <p className={cx(s.full, s.hint)}>
                  We&rsquo;ll use your details to send the video and may get in touch about it. One free video per
                  visitor.
                </p>
              </>
            )}
          </div>
          <FormStatus delivery={delivery} problem={errors.form} />
          <div className={s.actions}>
            <Button type="submit" variant="hot" disabled={busy}>
              {workshop ? "Download in full quality" : "Send my free video"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
