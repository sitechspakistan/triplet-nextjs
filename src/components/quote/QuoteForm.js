"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Icon, { TONES } from "@/components/service/Icon";
import FlipText from "@/components/ui/FlipText";
import { STUDIO } from "@/data/services";
import { cx } from "@/lib/cx";
import s from "./QuoteForm.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Off-screen "website" field that only bots fill in; the API ignores those submissions.
const HONEYPOT = { position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 };
const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

const STEPS = [
  { label: "Video type", cheer: "Let's start with the basics." },
  { label: "Project", cheer: "Nice pick! Now a little about the project." },
  { label: "Your details", cheer: "Last step, you're almost there!" },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={s.arrow}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Floating-label text field: the label sits inside the box and lifts when you type. */
function Field({ label, optional, wide, multiline, ...props }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <label className={cx(s.field, wide && s.wide)}>
      <Tag placeholder=" " {...props} />
      <span>
        {label}
        {optional && <em> (optional)</em>}
      </span>
    </label>
  );
}

/**
 * Lead capture card in three short steps:
 *  1. video type: AI-assisted, or Custom plus which video,
 *  2. plan (AI-assisted) or budget (Custom), and the brief,
 *  3. contact details.
 * Posts to /api/contact, then goes to the thank-you page.
 */
export default function QuoteForm({ kinds, types, budgets }) {
  const router = useRouter();
  const heading = useRef(null);
  const advance = useRef(null);
  const touched = useRef(false);
  const [step, setStep] = useState(0);
  const [kindValue, setKindValue] = useState(kinds[0].value);
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  // idle | noBudget | noMessage | invalid | sending | failed
  const [status, setStatus] = useState("idle");

  // Move focus to the new step's question so keyboard and screen reader users follow along.
  useEffect(() => {
    if (touched.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => () => clearTimeout(advance.current), []);

  function go(to) {
    touched.current = true;
    setStatus("idle");
    setStep(to);
  }

  const kind = kinds.find((k) => k.value === kindValue);
  const isCustom = Boolean(kind.videos);
  const options = kind.budgets ?? budgets;
  const budgetWord = isCustom ? "budget" : "plan";
  // Custom videos also need to know which video; AI-assisted can go straight on.
  const ready = !isCustom || Boolean(service);

  function pickKind(value) {
    setKindValue(value);
    // Plans and budget ranges differ, so start that choice again.
    setService("");
    setBudget("");
    setStatus("idle");
  }

  function pickType(value) {
    setService(value);
    // A short pause so the tick is seen before the next step slides in.
    clearTimeout(advance.current);
    advance.current = setTimeout(() => go(1), 380);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (step === 0) return ready && go(1);
    if (step === 1) {
      if (!budget) return setStatus("noBudget");
      if (!message.trim()) {
        setStatus("noMessage");
        event.currentTarget.elements.message.focus();
        return;
      }
      return go(2);
    }

    const form = event.currentTarget;
    const { name, email, phone, website } = Object.fromEntries(new FormData(form));
    if (!name.trim() || !EMAIL_PATTERN.test(email)) {
      setStatus("invalid");
      (name.trim() ? form.elements.email : form.elements.name).focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          kind: kindValue,
          video: isCustom ? service : "",
          budget,
          message: message.trim(),
          source: "Get a quote page",
          website,
          page: location.pathname,
        }),
      });
      if (!res.ok) throw new Error(res.statusText);
      router.push("/thank-you");
    } catch {
      setStatus("failed");
    }
  }

  const invalid = status === "invalid";
  const cta = step < 2 ? "Continue" : status === "sending" ? "Sending…" : "Get my free quote";

  return (
    <form className={s.card} onSubmit={handleSubmit} noValidate aria-labelledby="quote-form-title">
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={HONEYPOT} />
      <header className={s.head}>
        <div className={s.headRow}>
          <span className={s.formIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 4h6M9 3h6a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
              <path d="M16 4.5h1.5A1.5 1.5 0 0 1 19 6v14a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V6a1.5 1.5 0 0 1 1.5-1.5H8" />
              <path d="m8.5 13 2.2 2.2L15.5 10.5" />
            </svg>
          </span>
          <div className={s.headText}>
            <h2 id="quote-form-title">Request your free quote</h2>
            <p>Under a minute · no commitment</p>
          </div>
          <span className={s.stepCount} aria-live="polite">
            Step <b>{step + 1}</b> of {STEPS.length}
          </span>
        </div>
        <ol className={s.progress}>
          {STEPS.map(({ label }, i) => (
            <li
              key={label}
              className={cx(i < step && s.done, i === step && s.now)}
              aria-current={i === step ? "step" : undefined}
            >
              <span className={s.bar} aria-hidden="true" />
              <span className={s.stepLabel}>
                {i < step && <span aria-hidden="true">✓ </span>}
                {label}
              </span>
            </li>
          ))}
        </ol>
      </header>

      <div className={s.body}>
        <p className={s.cheer} aria-live="polite">
          {STEPS[step].cheer}
        </p>

        <div key={step} className={s.step}>
          {step === 0 && (
            <fieldset>
              <legend ref={heading} tabIndex={-1}>
                What kind of video do you need?
              </legend>
              <div className={s.kinds}>
                {kinds.map(({ value, icon, tone, text }) => (
                  <label key={value} className={s.type} style={{ "--tone": TONES[tone] }}>
                    <input
                      type="radio"
                      name="kind"
                      value={value}
                      checked={kindValue === value}
                      onChange={() => pickKind(value)}
                    />
                    <span className={s.tick} aria-hidden="true">
                      ✓
                    </span>
                    <span className={s.typeIcon}>
                      <Icon name={icon} tone={tone} />
                    </span>
                    <b>{value}</b>
                    <small>{text}</small>
                  </label>
                ))}
              </div>
              {isCustom && (
                <div className={s.subChoice}>
                  <p className={s.subLabel}>Which video?</p>
                  <div className={s.types}>
                    {types.map(({ value, icon, tone, text }) => (
                      <label key={value} className={s.type} style={{ "--tone": TONES[tone] }}>
                        <input
                          type="radio"
                          name="service"
                          value={value}
                          checked={service === value}
                          onChange={() => pickType(value)}
                        />
                        <span className={s.tick} aria-hidden="true">
                          ✓
                        </span>
                        <span className={s.typeIcon}>
                          <Icon name={icon} tone={tone} />
                        </span>
                        <b>{value}</b>
                        <small>{text}</small>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </fieldset>
          )}

          {step === 1 && (
            <>
              <fieldset>
                <legend ref={heading} tabIndex={-1}>
                  {isCustom ? "What budget do you have in mind?" : "Which plan suits you?"}
                </legend>
                <div className={s.budgets}>
                  {options.map((value) => (
                    <label key={value} className={s.budget}>
                      <input
                        type="radio"
                        name="budget"
                        value={value}
                        checked={budget === value}
                        onChange={() => {
                          setBudget(value);
                          setStatus("idle");
                        }}
                      />
                      <span>{value}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {status === "noBudget" && (
                <p className={s.alert} role="alert">
                  Please pick a {isCustom ? "budget range" : "plan"} to continue.
                </p>
              )}
              <Field
                label="Tell us about your project"
                required
                aria-invalid={status === "noMessage"}
                wide
                multiline
                name="message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status === "noMessage") setStatus("idle");
                }}
              />
              {status === "noMessage" && (
                <p className={s.alert} role="alert">
                  Please tell us a little about your project to continue.
                </p>
              )}
              <p className={s.tip}>Tip: what you&apos;re explaining, who it&apos;s for and when you need it.</p>
            </>
          )}

          {step === 2 && (
            <fieldset>
              <legend ref={heading} tabIndex={-1}>
                Where should we send your plan?
              </legend>
              <div className={s.fields}>
                <Field label="Your name" name="name" autoComplete="name" required aria-invalid={invalid} />
                <Field
                  label="Work email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={invalid}
                />
                <Field label="Phone, with country code" optional wide name="phone" type="tel" autoComplete="tel" />
              </div>
              {invalid && (
                <p className={s.alert} role="alert">
                  Please add your name and a valid work email.
                </p>
              )}
            </fieldset>
          )}
        </div>

        <div className={s.actions}>
          <button type="submit" className={s.cta} disabled={!ready || status === "sending"}>
            <FlipText>{step === 0 && !ready ? "Pick a video to continue" : cta}</FlipText>
            <Arrow />
          </button>
          {step > 0 && (
            <button type="button" className={s.back} onClick={() => go(step - 1)}>
              <FlipText>← Back</FlipText>
            </button>
          )}
        </div>

        {status === "failed" && (
          <p className={s.alert} role="alert">
            Something went wrong. Please try again, or email us at <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
            .
          </p>
        )}

        {step > 0 && (
          <div className={s.picked}>
            <span>Your choices:</span>
            <button type="button" onClick={() => go(0)} aria-label={`Video type: ${kindValue}. Change`}>
              <FlipText>{kindValue}</FlipText>
            </button>
            {isCustom && service && (
              <button type="button" onClick={() => go(0)} aria-label={`Video: ${service}. Change`}>
                <FlipText>{service}</FlipText>
              </button>
            )}
            {budget && step > 1 && (
              <button type="button" onClick={() => go(1)} aria-label={`${budgetWord}: ${budget}. Change`}>
                <FlipText>{budget}</FlipText>
              </button>
            )}
          </div>
        )}
      </div>

      <footer className={s.trust}>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          100% confidential, no spam
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          Reply within 1 business day
        </span>
        <span>
          <span className={s.stars} aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} viewBox="0 0 24 24">
                <path d={STAR} />
              </svg>
            ))}
          </span>
          5.0 on Clutch
        </span>
      </footer>
    </form>
  );
}
