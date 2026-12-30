// HTML email templates for form submissions. Email clients ignore most CSS, so
// these use tables and inline styles only, with a plain-text version of each.
import { LOGO_CID, SITE_URL, escapeHtml } from "./mailer";

const BRAND = {
  ink: "#0b0b0b",
  paper: "#f6f6f4",
  line: "#e6e6e2",
  mute: "#6b6b6b",
  orange: "#f99e1c",
  coral: "#f15b42",
  teal: "#00b5bc",
  navy: "#28245f",
};

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const STUDIO = {
  email: "info@creativetriplet.com",
  phone: "+1 (817) 753 4447",
  phoneHref: "tel:+18177534447",
  city: "Fort Worth, Texas, USA",
};

/** Text with line breaks kept, escaped for HTML. */
const multiline = (value) => escapeHtml(value).replace(/\r?\n/g, "<br>");

function button(href, label, color = BRAND.coral) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0;"><tr><td style="border-radius:999px;background:${color};">
<a href="${escapeHtml(href)}" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${escapeHtml(label)}</a>
</td></tr></table>`;
}

/** Shared frame: dark header with logo and the tri-colour brand stripe, white body, footer. */
function layout({ preheader, body, footer }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>Creative Triplet</title>
</head>
<body style="margin:0;padding:0;background:${BRAND.paper};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${BRAND.paper};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${BRAND.line};">
<tr><td style="background:${BRAND.ink};padding:16px 22px;">
<a href="${SITE_URL}" style="text-decoration:none;"><img src="cid:${LOGO_CID}" width="120" height="66" alt="Creative Triplet" style="display:block;border:0;width:120px;height:66px;color:#ffffff;background:${BRAND.ink};border-radius:12px;font-family:${FONT};font-size:20px;font-weight:700;"></a>
</td></tr>
<tr><td style="height:4px;line-height:4px;font-size:0;background:linear-gradient(90deg,${BRAND.teal} 0 33%,${BRAND.coral} 33% 66%,${BRAND.orange} 66% 100%);background-color:${BRAND.coral};">&nbsp;</td></tr>
<tr><td style="padding:36px 32px 32px;font-family:${FONT};font-size:16px;line-height:1.6;color:${BRAND.ink};">
${body}
</td></tr>
<tr><td style="padding:22px 32px;background:${BRAND.paper};border-top:1px solid ${BRAND.line};font-family:${FONT};font-size:13px;line-height:1.6;color:${BRAND.mute};">
${footer}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

const studioFooter = `<strong style="color:${BRAND.ink};">Creative Triplet</strong> · Animated videos for VC-backed startups<br>
<a href="mailto:${STUDIO.email}" style="color:${BRAND.mute};">${STUDIO.email}</a> · <a href="${STUDIO.phoneHref}" style="color:${BRAND.mute};">${STUDIO.phone}</a> · ${STUDIO.city}<br>
<a href="${SITE_URL}" style="color:${BRAND.mute};">creativetriplet.com</a>`;

// ── Email to the studio ─────────────────────────────────────────

/**
 * New-submission email for the team. `fields` is [label, value] pairs; empty
 * values show as "Not provided". `long` is an optional free-text field shown
 * in full below the table, `action` an optional extra { label, href } button.
 */
export function teamEmail({ title, intro, fields, long, action, replyEmail, meta }) {
  const rows = fields
    .map(
      ([label, value], i) => `<tr>
<td style="padding:12px 14px;width:34%;vertical-align:top;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:${BRAND.mute};${i ? `border-top:1px solid ${BRAND.line};` : ""}">${escapeHtml(label)}</td>
<td style="padding:12px 14px;vertical-align:top;font-size:15px;color:${BRAND.ink};${i ? `border-top:1px solid ${BRAND.line};` : ""}">${value ? multiline(value) : `<span style="color:${BRAND.mute};">Not provided</span>`}</td>
</tr>`
    )
    .join("");

  const longBlock = long?.value
    ? `<p style="margin:28px 0 8px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:${BRAND.mute};">${escapeHtml(long.label)}</p>
<div style="padding:16px 18px;border-left:4px solid ${BRAND.orange};background:${BRAND.paper};border-radius:0 10px 10px 0;font-size:15px;">${multiline(long.value)}</div>`
    : "";

  const metaLine = meta
    .filter(([, v]) => v)
    .map(([k, v]) => `${escapeHtml(k)}: ${escapeHtml(v)}`)
    .join(" · ");

  const body = `<p style="margin:0 0 6px;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${BRAND.coral};">New website lead</p>
<h1 style="margin:0 0 12px;font-size:26px;line-height:1.25;color:${BRAND.ink};">${escapeHtml(title)}</h1>
<p style="margin:0 0 24px;color:${BRAND.mute};">${escapeHtml(intro)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${BRAND.line};border-radius:12px;border-collapse:separate;">${rows}</table>
${longBlock}
${action ? `<div style="margin-top:28px;">${button(action.href, action.label, BRAND.ink)}</div>` : ""}
${replyEmail ? `<div style="margin-top:28px;">${button(`mailto:${replyEmail}`, `Reply to ${replyEmail}`)}</div>` : ""}`;

  const footer = `Sent from the form on <a href="${SITE_URL}" style="color:${BRAND.mute};">creativetriplet.com</a>. Hitting reply goes straight to the sender.${metaLine ? `<br>${metaLine}` : ""}`;

  const text = [
    `NEW WEBSITE LEAD: ${title}`,
    intro,
    "",
    ...fields.map(([label, value]) => `${label}: ${value || "Not provided"}`),
    long?.value ? `\n${long.label}:\n${long.value}` : "",
    action ? `\n${action.label}: ${action.href}` : "",
    "",
    metaLine,
  ].join("\n");

  return { html: layout({ preheader: intro, body, footer }), text };
}

// ── Auto-replies to the visitor ─────────────────────────────────

const signOff = `<p style="margin:28px 0 0;">Speak soon,<br><strong>The Creative Triplet team</strong></p>`;

function nextSteps(steps) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 26px;">
${steps
  .map(
    ([title, text], i) => `<tr>
<td style="width:44px;padding:10px 0;vertical-align:top;"><div style="width:32px;height:32px;line-height:32px;border-radius:50%;text-align:center;font-size:14px;font-weight:700;color:#ffffff;background:${[BRAND.teal, BRAND.coral, BRAND.orange][i % 3]};">${i + 1}</div></td>
<td style="padding:10px 0;vertical-align:top;font-size:15px;"><strong>${title}</strong><br><span style="color:${BRAND.mute};">${text}</span></td>
</tr>`
  )
  .join("")}
</table>`;
}

const firstName = (name) => escapeHtml((name || "").trim().split(/\s+/)[0] || "there");

/** "Thanks for your interest" reply to a quote or contact request. */
export function quoteAutoReply({ name, kind, video, budget, message }) {
  const summary = [
    kind && `<strong>Video type:</strong> ${escapeHtml(kind)}`,
    video && `<strong>Video:</strong> ${escapeHtml(video)}`,
    budget && `<strong>${kind?.startsWith("AI") ? "Plan" : "Budget"}:</strong> ${escapeHtml(budget)}`,
    message && `<strong>Your brief:</strong><br>${multiline(message)}`,
  ]
    .filter(Boolean)
    .join("<br><br>");

  const body = `<h1 style="margin:0 0 16px;font-size:26px;line-height:1.25;">Thanks for reaching out, ${firstName(name)}!</h1>
<p style="margin:0 0 16px;">Thank you for your interest in Creative Triplet. Your message is with our team, and one of our producers will get back to you within <strong>one business day</strong> with ideas and next steps.</p>
<p style="margin:0 0 8px;font-weight:700;">What happens next</p>
${nextSteps([
  ["We review your brief", "We look at your product, your audience and what the video needs to do."],
  ["We get in touch", "Expect a reply with questions, ideas and a ballpark quote."],
  ["Free creative session", "If it’s a fit, we talk it through and map out your story."],
])}
${summary ? `<div style="padding:16px 18px;margin:0 0 26px;background:${BRAND.paper};border-radius:12px;font-size:14px;color:${BRAND.ink};">${summary}</div>` : ""}
<p style="margin:0 0 6px;">Prefer to pick a time now? Book a call straight into our calendar:</p>
${button(`${SITE_URL}/book-a-meeting`, "Book a free call", BRAND.coral)}
<p style="margin:26px 0 6px;">While you wait, see the videos that helped our clients raise $850M+:</p>
${button(`${SITE_URL}/work`, "Browse our work", BRAND.ink)}
${signOff}`;

  const footer = `${studioFooter}<br><br>You’re receiving this because you contacted us through our website. Just reply to this email if you have anything to add.`;

  const text = `Thanks for reaching out, ${(name || "").trim().split(/\s+/)[0] || "there"}!

Thank you for your interest in Creative Triplet. Your message is with our team, and one of our producers will get back to you within one business day with ideas and next steps.

What happens next
1. We review your brief
2. We get in touch with questions, ideas and a ballpark quote
3. If it's a fit, a free creative session to map out your story

Book a free call: ${SITE_URL}/book-a-meeting
Browse our work: ${SITE_URL}/work

Speak soon,
The Creative Triplet team
${STUDIO.email} · ${STUDIO.phone}`;

  return {
    subject: "Thanks for contacting Creative Triplet. We’ll be in touch soon",
    html: layout({ preheader: "Your message is with our team. We’ll reply within one business day.", body, footer }),
    text,
  };
}

/** Reply to a Demo Script Kit request. Links the PDF when KIT_URL is set. */
export function kitAutoReply({ name, kitUrl }) {
  const delivery = kitUrl
    ? `<p style="margin:0 0 6px;">Here’s your copy of the Demo Script Kit:</p>
${button(kitUrl, "Download the Demo Script Kit", BRAND.coral)}`
    : `<p style="margin:0;">Our team will send your copy of the Demo Script Kit to this address shortly.</p>`;

  const body = `<h1 style="margin:0 0 16px;font-size:26px;line-height:1.25;">Your Demo Script Kit, ${firstName(name)}</h1>
<p style="margin:0 0 16px;">Thanks for your interest in Creative Triplet! The kit is the same script structure we use on every SaaS and startup project.</p>
${delivery}
<p style="margin:26px 0 8px;font-weight:700;">Inside the kit</p>
<ul style="margin:0 0 24px;padding-left:20px;color:${BRAND.ink};">
<li>The beat-by-beat structure for a short product demo</li>
<li>A fill-in script template for investor explainers</li>
<li>A teardown of a deep-tech story built for a pitch deck</li>
<li>A pre-kickoff checklist so your video ships faster</li>
</ul>
<p style="margin:0 0 6px;">Want us to make the video for you? Book a free call and we’ll map out your story together:</p>
${button(`${SITE_URL}/book-a-meeting`, "Book a free call", BRAND.ink)}
${signOff}`;

  const footer = `${studioFooter}<br><br>You’re receiving this because you requested the Demo Script Kit on our website.`;

  const text = `Your Demo Script Kit, ${(name || "").trim().split(/\s+/)[0] || "there"}

Thanks for your interest in Creative Triplet! The kit is the same script structure we use on every SaaS and startup project.

${kitUrl ? `Download it here: ${kitUrl}` : "Our team will send your copy of the Demo Script Kit to this address shortly."}

Want us to make the video for you? Book a free call: ${SITE_URL}/book-a-meeting

Speak soon,
The Creative Triplet team
${STUDIO.email} · ${STUDIO.phone}`;

  return {
    subject: "Your Demo Script Kit from Creative Triplet",
    html: layout({
      preheader: "Thanks for your interest. Here’s the script structure behind our best explainers.",
      body,
      footer,
    }),
    text,
  };
}

// ── Free video campaigns ────────────────────────────────────────

const OCCASIONS = {
  christmas: { video: "Christmas video", thanks: "Santa’s on it.", wish: "Merry Christmas" },
  "new-year": { video: "New Year video", thanks: "Your video is on its way.", wish: "Happy New Year" },
};

/** "Acme Christmas video", or just "New Year video" when we don't know the company. */
const videoTitle = (occasion, company) => [company, OCCASIONS[occasion].video].filter(Boolean).join(" ");

/**
 * Short lead email for the team: who it is, and a link to the video they will get. `note` says
 * what happens next. `link` is { label, href }.
 */
export function videoLeadEmail({ occasion, name, email, note, link }) {
  const title = `${OCCASIONS[occasion].video} lead`;
  const row = (label, value) => `<p style="margin:0 0 6px;"><strong>${label}:</strong> ${value}</p>`;
  const anchor = (href, text) =>
    `<a href="${escapeHtml(href)}" style="color:${BRAND.coral};word-break:break-all;">${escapeHtml(text)}</a>`;

  const body = `<h1 style="margin:0 0 20px;font-size:26px;line-height:1.25;">${title}</h1>
${row("Name", escapeHtml(name))}
${row("Email", anchor(`mailto:${email}`, email))}
${link ? row(link.label, anchor(link.href, link.href)) : ""}
<p style="margin:20px 0 0;color:${BRAND.mute};">${escapeHtml(note)}</p>`;

  const text = [
    title,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    ...(link ? [`${link.label}: ${link.href}`] : []),
    "",
    note,
  ].join("\n");

  return {
    html: layout({ preheader: `${name}, ${email}`, body, footer: "Reply to this email to write to them." }),
    text,
  };
}

/** The finished video. `occasion` is a key of OCCASIONS, `video` is { url, downloadUrl } from our storage. */
export function videoReadyEmail({ occasion, name, company, video }) {
  const { video: kind, wish } = OCCASIONS[occasion];
  const title = videoTitle(occasion, company);
  const owner = company ? "The" : "Your";
  const body = `<h1 style="margin:0 0 16px;font-size:26px;line-height:1.25;">Your video is ready, ${firstName(name)}!</h1>
<p style="margin:0 0 16px;">${owner} ${escapeHtml(title)} is finished. Click below to download it.</p>
${button(video.downloadUrl, "Download my video", BRAND.coral)}
<p style="margin:16px 0 0;font-size:14px;color:${BRAND.mute};">On a phone, or just want a look first? <a href="${escapeHtml(video.url)}" style="color:${BRAND.ink};">Watch it in your browser</a>.</p>
<p style="margin:28px 0 6px;">Post it, or send it to your clients and your team. And if you’d like a video with your own story and characters, let’s talk:</p>
${button(`${SITE_URL}/book-a-meeting`, "Book a free call", BRAND.ink)}
<p style="margin:28px 0 0;">${wish},<br><strong>The Creative Triplet team</strong></p>`;

  const footer = `${studioFooter}<br><br>You’re receiving this because you asked for a free ${kind} on our website.`;

  const text = `Your video is ready, ${(name || "").trim().split(/\s+/)[0] || "there"}!

${owner} ${title} is finished.

Download it: ${video.downloadUrl}
Watch it in your browser: ${video.url}

Want a video with your own story and characters?
Book a free call: ${SITE_URL}/book-a-meeting

${wish},
The Creative Triplet team
${STUDIO.email} · ${STUDIO.phone}`;

  return {
    subject: `Your ${title} is ready`,
    html: layout({ preheader: `Click to download your free ${kind}.`, body, footer }),
    text,
  };
}

/** Thank-you for a free video request, sent straight away. */
export function videoRequestReply({ occasion, name, company, minutes, seconds }) {
  const { video: kind, thanks, wish } = OCCASIONS[occasion];
  const title = videoTitle(occasion, company);
  const owner = company ? "the" : "your";
  const body = `<h1 style="margin:0 0 16px;font-size:26px;line-height:1.25;">Thank you, ${firstName(name)}! ${thanks}</h1>
<p style="margin:0 0 16px;">We have everything we need for ${owner} ${escapeHtml(title)}. We’ll send it to this address <strong>within ${minutes} minutes</strong>.</p>
<p style="margin:0 0 8px;font-weight:700;">When it lands</p>
${nextSteps([
  ["Watch it with the sound on", `It’s ${seconds} seconds long and made for phones.`],
  ["Share it", "Post it, or send it to your clients and your team."],
  ["Can’t see it?", "Check your spam folder, or just reply to this email."],
])}
<p style="margin:0 0 6px;">Want something bigger? We make custom videos with your own story and characters:</p>
${button(`${SITE_URL}/book-a-meeting`, "Book a free call", BRAND.coral)}
<p style="margin:26px 0 6px;">Or take a look at what we’ve made for others:</p>
${button(`${SITE_URL}/work`, "Browse our work", BRAND.ink)}
<p style="margin:28px 0 0;">${wish},<br><strong>The Creative Triplet team</strong></p>`;

  const footer = `${studioFooter}<br><br>You’re receiving this because you asked for a free ${kind} on our website.`;

  const text = `Thank you, ${(name || "").trim().split(/\s+/)[0] || "there"}! ${thanks}

We have everything we need for ${owner} ${title}. We'll send it to this address within ${minutes} minutes.

Can't see it by then? Check your spam folder, or just reply to this email.

Want something bigger? We make custom videos with your own story and characters.
Book a free call: ${SITE_URL}/book-a-meeting
Browse our work: ${SITE_URL}/work

${wish},
The Creative Triplet team
${STUDIO.email} · ${STUDIO.phone}`;

  return {
    subject: `Thank you! Your ${kind} arrives within ${minutes} minutes`,
    html: layout({ preheader: `We’ll send your video to this address within ${minutes} minutes.`, body, footer }),
    text,
  };
}
