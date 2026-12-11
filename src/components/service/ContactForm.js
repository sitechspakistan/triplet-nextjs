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

/** Quote request form. Posts to /api/contact, which emails the studio and auto-replies to the visitor. */
export default function ContactForm({ service, brief }) {
  // idle | invalid | sending | sent | failed
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const missing = [
      !data.name.trim() && "name",
      !EMAIL_PATTERN.test(data.email) && "email",
      !data.budget && "budget",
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
        body: JSON.stringify({ ...data, service, page: location.pathname, source: "Contact form" }),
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
        Budget
        <select name="budget" required defaultValue="" aria-invalid={invalid}>
          <option value="" disabled>
            Select your budget
          </option>
          {quotePage.contactBudgets.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <label className={s.full}>
        Brief
        <textarea name="message" placeholder={brief} />
      </label>

      {invalid && (
        <p className={cx(s.full, s.note)} role="alert">
          Please add your name, a valid work email and your budget.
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
