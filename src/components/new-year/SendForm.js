"use client";

import { useState } from "react";
import Link from "next/link";
import { EMAIL_PATTERN, Honeypot } from "@/components/campaign/Honeypot";
import { DELIVERY_MINUTES, NAME_LIMIT } from "@/data/new-year";
import s from "./Create.module.css";

const BUSY_TEXT = {
  making: "Making your video. Please keep this page open.",
  uploading: "Sending your video. Please keep this page open.",
  sending: "Almost done…",
};

const CHECKS = {
  name: (value) => !value && "Add your name.",
  email: (value) => !EMAIL_PATTERN.test(value) && "Add a valid email, so we can send your video.",
};

/** Name, email and the send button. `onSend` gets { name, email, nickname }. */
export default function SendForm({ delivery, onSend }) {
  const [values, setValues] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});
  const { status, progress, busy } = delivery;

  function submit(event) {
    event.preventDefault();
    if (busy) return;
    const { elements } = event.currentTarget;
    const person = { name: values.name.trim(), email: values.email.trim() };
    const found = Object.keys(CHECKS)
      .map((key) => [key, CHECKS[key](person[key])])
      .filter(([, text]) => text);
    setErrors(Object.fromEntries(found));
    if (found.length) elements[found[0][0]].focus();
    else onSend({ ...person, nickname: elements.nickname.value });
  }

  const field = (key, label, props) => (
    <label>
      {label}
      <input
        name={key}
        value={values[key]}
        autoComplete={key}
        readOnly={busy}
        onChange={(e) => {
          const { value } = e.target;
          setValues((all) => ({ ...all, [key]: value }));
          setErrors((all) => ({ ...all, [key]: "" }));
        }}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        {...props}
      />
      {errors[key] && (
        <span id={`${key}-error`} className={s.fieldError}>
          {errors[key]}
        </span>
      )}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate aria-label="Get your video by email">
      <Honeypot />
      <div className={s.fields}>
        {field("name", "Your name", { maxLength: NAME_LIMIT })}
        {field("email", "Email", { type: "email", maxLength: 254 })}
      </div>
      <div className={s.go}>
        <button type="submit" className={s.main} disabled={busy}>
          Send my free video
        </button>
      </div>
      {busy && <progress max="1" value={status === "sending" ? undefined : progress} aria-label="Video progress" />}
      <p className={s.status} role="status">
        {busy
          ? BUSY_TEXT[status]
          : `We'll email your video within ${DELIVERY_MINUTES} minutes, and may get in touch about it. One free video per visitor.`}
      </p>
      {status === "failed" && (
        <p className={s.error} role="alert">
          We couldn&rsquo;t send your video. Please check your connection and try again.
        </p>
      )}
    </form>
  );
}

/** Replaces the controls once a video was sent: the countdown, then the one-video limit. */
export function Outcome({ delivery, email }) {
  const { waiting, left } = delivery;
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  return (
    <section className={s.outcome} role="status">
      {waiting ? (
        <>
          <h2>Thank you! Your video is on its way.</h2>
          <p>
            We&rsquo;ll send it to {email ? <b>{email}</b> : "your inbox"} within {DELIVERY_MINUTES} minutes.
          </p>
          <p className={s.countdown} role="timer" aria-label="Time left">
            {left > 0 ? clock : "Any minute now"}
          </p>
          <p>
            Can&rsquo;t find it by then? Check your spam folder. While you wait, book a call and tell us what
            you&rsquo;d make next.
          </p>
        </>
      ) : (
        <>
          <h2>You&rsquo;ve used your free video.</h2>
          <p>
            It&rsquo;s one per visitor, and yours has already been made. Want something more? We make custom videos with
            your own story, characters and style.
          </p>
        </>
      )}
      <div className={s.go}>
        <Link href="/book-a-meeting" className={s.main}>
          Book a free call
        </Link>
        <Link href="/work">See our work</Link>
      </div>
    </section>
  );
}
