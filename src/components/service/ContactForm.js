"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { STUDIO } from "@/data/services";
import quotePage from "@/data/quote";
import s from "./Contact.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Off-screen "website" field that only bots fill in; the API ignores those submissions.
const HONEYPOT = { position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 };

const { kinds } = quotePage;

/**
 * Quote request form. Posts to /api/contact, which emails the studio and auto-replies to the visitor.
 * "Video type" comes first: AI-assisted shows the plans in place of budgets, and
 * Custom adds a "Video" choice before the usual budget ranges (see quotePage.kinds).
 * `askBudget={false}` leaves out the plan / budget question, for pages that don't mention prices.
 */
export default function ContactForm({ service, brief, askBudget = true }) {
  // idle | invalid | sending | sent | failed
  const [status, setStatus] = useState("idle");
  const [kindValue, setKindValue] = useState(kinds[0].value);
  const kind = kinds.find((k) => k.value === kindValue);
  const budgets = kind.budgets ?? quotePage.budgets;

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const missing = [
      !data.name.trim() && "name",
      !EMAIL_PATTERN.test(data.email) && "email",
      kind.videos && !data.video && "video",
      askBudget && !data.budget && "budget",
    ].filter(Boolean);
    if (missing.length) {
      setStatus("invalid");
      form.elements[missing[0]].focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service,
          page: location.pathname,
          source: askBudget ? "Contact form" : "Landing page form",
        }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className={s.form}>
        <p className={cx(s.status, s.success)} role="status">
          Thanks, your brief is with our team. We&apos;ll be in touch within one business day.
        </p>
      </div>
    );
  }

  const invalid = status === "invalid";

  return (
    <form className={s.form} onSubmit={handleSubmit} noValidate aria-label="Request a quote">
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={HONEYPOT} />
      <label>
        Name
        <input name="name" autoComplete="name" required aria-invalid={invalid} />
      </label>
      <label>
        Work email
        <input name="email" type="email" autoComplete="email" required aria-invalid={invalid} />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Video type
        <select name="kind" value={kindValue} onChange={(e) => setKindValue(e.target.value)}>
          {kinds.map(({ value }) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      {kind.videos && (
        <label className={cx(!askBudget && s.full)}>
          Video
          <select name="video" required defaultValue="" aria-invalid={invalid}>
            <option value="" disabled>
              Select a video
            </option>
            {kind.videos.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      )}
      {/* Keyed by the video type so the choice resets when the options change. */}
      {askBudget && (
        <label className={cx(!kind.videos && s.full)}>
          {kind.budgets ? "Plan" : "Budget"}
          <select key={kindValue} name="budget" required defaultValue="" aria-invalid={invalid}>
            <option value="" disabled>
              {kind.budgets ? "Select a plan" : "Select your budget"}
            </option>
            {budgets.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
      )}
      <label className={s.full}>
        Brief
        <textarea name="message" placeholder={brief} />
      </label>

      {invalid && (
        <p className={cx(s.full, s.note)} role="alert">
          {askBudget
            ? `Please add your name, a valid work email${kind.videos ? ", the video" : ""} and your ${kind.budgets ? "plan" : "budget"}.`
            : `Please add your name${kind.videos ? ", a valid work email and the video" : " and a valid work email"}.`}
        </p>
      )}

      <div className={cx(s.full, s.actions)}>
        <Button type="submit" variant="hot" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
      </div>

      {status === "failed" && (
        <p className={cx(s.full, s.status, s.error)} role="alert">
          Something went wrong. Please try again, or email us at {STUDIO.email}.
        </p>
      )}
    </form>
  );
}
