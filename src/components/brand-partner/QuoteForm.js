"use client";

import { useState } from "react";
import form from "@/components/service/Contact.module.css";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { STUDIO } from "@/data/services/shared";
import { useQuote } from "./QuoteContext";
import s from "./Contact.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MISSING = { name: "your name", email: "a valid work email" };

/** Quote form, styled like the contact form on the other pages. Posts to /api/contact, with the stage and picked services at the top of the brief. */
export default function QuoteForm({ service, stages, placeholder }) {
  const { picked, clear } = useQuote();
  // idle | sending | sent | failed
  const [status, setStatus] = useState("idle");
  const [missing, setMissing] = useState([]);

  async function handleSubmit(event) {
    event.preventDefault();
    const el = event.currentTarget;
    const { stage, message, ...data } = Object.fromEntries(new FormData(el));

    const empty = [!data.name.trim() && "name", !EMAIL_PATTERN.test(data.email.trim()) && "email"].filter(Boolean);
    setMissing(empty);
    if (empty.length) {
      setStatus("idle");
      el.elements[empty[0]].focus();
      return;
    }

    setStatus("sending");
    const brief = [stage && `Stage: ${stage}`, picked.length && `Services: ${picked.join(", ")}`, message.trim()];
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service,
          message: brief.filter(Boolean).join("\n\n"),
          page: location.pathname,
          // The API skips the budget question for this source.
          source: "Landing page form",
        }),
      });
      if (!res.ok) throw new Error("Not sent");
      el.reset();
      clear();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className={form.form} onSubmit={handleSubmit} noValidate aria-label="Request a quote">
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input className={s.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        Name
        <input name="name" autoComplete="name" required aria-invalid={missing.includes("name")} />
      </label>
      <label>
        Work email
        <input name="email" type="email" autoComplete="email" required aria-invalid={missing.includes("email")} />
      </label>
      <label>
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Where are you today?
        <select name="stage" defaultValue="">
          <option value="">Choose one</option>
          {stages.map((stage) => (
            <option key={stage}>{stage}</option>
          ))}
        </select>
      </label>

      <div className={cx(form.full, s.picked)}>
        {picked.length > 0 ? (
          <>
            <b>Your quote will cover</b>
            <ul>
              {picked.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </>
        ) : (
          <>
            Nothing added yet. <a href="#services">Choose your services</a>, or just tell us about your business below.
          </>
        )}
      </div>

      <label className={form.full}>
        About your business
        <textarea name="message" placeholder={placeholder} />
      </label>

      <div className={cx(form.full, form.actions)}>
        <Button type="submit" variant="hot" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Get my plan and quote"}
        </Button>
      </div>

      {missing.length > 0 && (
        <p className={cx(form.full, form.note)} role="alert">
          Please add {missing.map((field) => MISSING[field]).join(" and ")}.
        </p>
      )}
      {status === "sent" && (
        <p className={cx(form.status, form.success)} role="status">
          Thanks, your brief is with our team. We&apos;ll be in touch within one business day.
        </p>
      )}
      {status === "failed" && (
        <p className={cx(form.full, form.status, form.error)} role="alert">
          That didn&apos;t send. Please email {STUDIO.email} or call {STUDIO.phones[0].label}. Your answers are still
          here.
        </p>
      )}
    </form>
  );
}
