// Server-only email helpers for the form API routes. Settings come from .env.
import { readFileSync } from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

const env = (key, fallback = "") => (process.env[key] ?? fallback).trim();

export const SITE_URL = env("SITE_URL", "https://creativetriplet.com").replace(/\/$/, "");

// The logo travels inside each email (templates show it with src="cid:…"), so it
// doesn't depend on the site's address or on a preview link being public.
export const LOGO_CID = "logo@creativetriplet";
let attachments;

function logoAttachment() {
  if (attachments) return attachments;
  try {
    const content = readFileSync(path.join(process.cwd(), "public/images/email-logo.png"));
    attachments = [{ filename: "creative-triplet.png", content, cid: LOGO_CID, contentDisposition: "inline" }];
  } catch (error) {
    // Never lose an enquiry over the logo; the email shows "Creative Triplet" as text instead.
    console.error("[mailer] Could not read the logo:", error);
    attachments = [];
  }
  return attachments;
}

let transporter;

/** One shared SMTP connection, created on first use. */
function getTransporter() {
  if (transporter) return transporter;

  const host = env("SMTP_HOST");
  const user = env("SMTP_USER");
  const pass = env("SMTP_PASS");
  if (!host || !user || !pass || host === "smtp.example.com") {
    throw new Error("SMTP is not configured. Fill in SMTP_HOST, SMTP_USER and SMTP_PASS in .env.");
  }

  const port = Number(env("SMTP_PORT", "465"));
  transporter = nodemailer.createTransport({
    host,
    port,
    secure: env("SMTP_SECURE") ? env("SMTP_SECURE") === "true" : port === 465,
    auth: { user, pass },
  });
  return transporter;
}

const list = (value) =>
  value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

function from() {
  const address = env("MAIL_FROM") || env("SMTP_USER");
  return { name: env("MAIL_FROM_NAME", "Creative Triplet"), address };
}

/**
 * Email to the studio inbox (MAIL_TO). Replies go straight to the visitor. `files` are
 * attached. `testInbox` sends it there instead, without the MAIL_CC copies.
 */
export async function sendToTeam({ subject, html, text, replyTo, files = [], testInbox }) {
  const to = testInbox ? [testInbox] : list(env("MAIL_TO"));
  if (!to.length) throw new Error("MAIL_TO is not set in .env.");
  const cc = testInbox ? [] : list(env("MAIL_CC"));
  await getTransporter().sendMail({
    from: from(),
    to,
    cc,
    replyTo,
    subject,
    html,
    text,
    attachments: [...logoAttachment(), ...files],
  });
}

/** Auto-reply to the person who filled in the form. Replies go to the studio inbox. */
export async function sendToVisitor({ to, subject, html, text }) {
  const replyTo = list(env("MAIL_TO"))[0];
  await getTransporter().sendMail({ from: from(), to, replyTo, subject, html, text, attachments: logoAttachment() });
}

export const kitUrl = () => env("KIT_URL");

// ── Input handling ──────────────────────────────────────────────

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isEmail = (value) => typeof value === "string" && value.length <= 254 && EMAIL_PATTERN.test(value);

/** Trims a submitted value to a plain string of at most `max` characters. */
export function clean(value, max = 200) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

/** Escapes text for safe use inside email HTML. */
export function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}

/** Visitor's IP, as passed on by the host's proxy. */
export function clientIp(req) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "";
}
