// Christmas Gift: emails us the visitor's details with a link to their video (or a
// smaller copy attached, when no video storage is connected), and sends the visitor a
// thank-you. n8n then adds them to our Google Sheet and has their video emailed a few
// minutes later (./deliver). Without n8n we send the video by hand. Used by /christmas-gift,
// /christmas-present and /free-christmas-present.
import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { DELIVERY_MINUTES, LIMITS, LIMIT_COOKIE, TEMPLATES } from "@/data/christmas-gift";
import { PRESENTS } from "@/data/free-christmas-present";
import { automationReady, sendToN8n } from "@/lib/automation";
import { teamEmail, videoRequestReply } from "@/lib/email-templates";
import { SITE_URL, clean, clientIp, isEmail, sendToTeam, sendToVisitor } from "@/lib/mailer";
import { findVideo, storageReady } from "@/lib/video-storage";

export const runtime = "nodejs";
// Passing a few megabytes on to the mail server can take a moment.
export const maxDuration = 60;

const COOKIE_DAYS = 60;

const fail = (error, status, extra) => Response.json({ success: false, error, ...extra }, { status });

/** Bytes of an uploaded file, or null when it's missing, too large or not of the expected type. */
async function upload(file, maxBytes, isType) {
  if (!file || typeof file === "string" || !file.size || file.size > maxBytes) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  return isType(bytes) ? bytes : null;
}

const isMp4 = (bytes) => bytes.toString("latin1", 4, 8) === "ftyp";
const isPng = (bytes) => bytes.toString("latin1", 1, 4) === "PNG";

/** Private page that remakes this video in full quality. Off until SANTA_KEY is set. */
function workshopLink(details) {
  const key = process.env.SANTA_KEY?.trim();
  if (!key) return undefined;
  const data = Buffer.from(JSON.stringify(details)).toString("base64url");
  return {
    label: "Make it in full quality",
    href: `${SITE_URL}/christmas-gift/workshop?key=${encodeURIComponent(key)}#${data}`,
  };
}

export async function POST(req) {
  const jar = await cookies();
  if (jar.has(LIMIT_COOKIE)) return fail("You've already used your free video.", 429, { limit: true });

  let form;
  try {
    form = await req.formData();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Hidden field: people never see it, spam bots fill it in. Pretend it worked.
  if (clean(form.get("nickname"))) return Response.json({ success: true });

  // One line each, so nothing can break out of an email header.
  const field = (key, max) => clean(form.get(key), max).replace(/\s+/g, " ");
  const name = field("name", LIMITS.name);
  const email = field("email", 254);
  const company = field("company", LIMITS.company);
  const website = field("website", LIMITS.website);
  const brief = field("brief", LIMITS.brief);
  // /free-christmas-present only asks for the company, name and email.
  const present = PRESENTS.find(({ id }) => id === form.get("template"));
  const template = present ?? TEMPLATES.find(({ id }) => id === form.get("template"));
  if (!name || !isEmail(email) || !company || !template || (!present && (!website || !brief))) {
    return fail("Please fill in every field, with a valid email.", 400);
  }

  const [video, logo] = await Promise.all([
    upload(form.get("video"), 4e6, isMp4),
    upload(form.get("logo"), 1e6, isPng),
  ]);
  // Already uploaded by the browser: only pass on links to our own storage.
  const uploaded = clean(form.get("videoUrl"), 500);
  let videoLink = "";
  if (uploaded && storageReady()) {
    try {
      videoLink = (await findVideo(uploaded)).url;
    } catch (error) {
      console.error("[christmas-gift] Could not find the uploaded video:", error);
    }
  }
  const hasVideo = Boolean(video || videoLink);
  const silent = form.get("silent") === "yes";
  // n8n only sends finished videos; the others need us first.
  const automatic = automationReady() && Boolean(videoLink) && !silent;
  const file =
    company
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "") || "company";
  const due = new Date(Date.now() + DELIVERY_MINUTES * 60_000);

  const style = present ? `Snowy house (${present.name})` : `${template.name} (${template.look})`;
  const page = clean(form.get("page"), 300);

  const team = teamEmail({
    title: `${company} · Christmas video`,
    intro: automatic
      ? `${name} gets this video by email automatically within ${DELIVERY_MINUTES} minutes. You don't need to do anything.`
      : `${name} is waiting for this video. Send it by ${due.toUTCString()}.`,
    fields: [
      ["Name", name],
      ["Email", email],
      ["Company", company],
      ...(present ? [] : [["Website", website]]),
      ["Video", style],
      [
        "File",
        !hasVideo
          ? "MISSING. Their browser couldn't make the video, or the upload failed, so please make it yourself."
          : silent
            ? "Ready, but WITHOUT MUSIC. Their browser couldn't add sound, so please remake it before sending."
            : videoLink
              ? automatic
                ? "Full quality, sent to them automatically"
                : "Full quality, ready to send. Use the link below."
              : "Attached (smaller copy), ready to send",
      ],
      ...(videoLink ? [["Video link", videoLink]] : []),
    ],
    long: present ? undefined : { label: "Message in the video", value: brief },
    action:
      videoLink && !silent
        ? { label: "Open the video", href: videoLink }
        : workshopLink({ template: template.id, company, ...(present ? {} : { website, brief }) }),
    replyEmail: email,
    meta: [
      ["Page", page],
      ["IP", clientIp(req)],
      ["Sent", new Date().toUTCString()],
    ],
  });

  try {
    await sendToTeam({
      subject: `Christmas video: ${company} (${name})${hasVideo ? "" : " · video missing"}`,
      replyTo: { name, address: email },
      files: [
        ...(video ? [{ filename: `${file}-christmas-video.mp4`, content: video, contentType: "video/mp4" }] : []),
        ...(logo ? [{ filename: `${file}-logo.png`, content: logo, contentType: "image/png" }] : []),
      ],
      ...team,
    });
  } catch (error) {
    console.error("[christmas-gift] Could not email the team:", error);
    return fail("We couldn't send your video.", 500);
  }

  // The lead is safe once the team has it, so nothing below shows the visitor an error.
  const thankYou = sendToVisitor({
    to: { name, address: email },
    ...videoRequestReply({
      occasion: "christmas",
      name,
      company,
      minutes: DELIVERY_MINUTES,
      seconds: present ? 20 : 12,
    }),
  }).catch((error) => console.error("[christmas-gift] Thank-you email failed:", error));

  const handOver = async () => {
    if (!automationReady()) return;
    try {
      const lead = {
        id: randomUUID(),
        name,
        email,
        company,
        website,
        message: brief,
        page,
        style,
        videoUrl: videoLink,
      };
      await sendToN8n({ ...lead, automatic });
    } catch (error) {
      console.error("[christmas-gift] Could not hand the lead to n8n:", error);
      await sendToTeam({
        subject: `Check n8n: ${company} (${name})`,
        replyTo: { name, address: email },
        ...teamEmail({
          title: `${company} is not in the Google Sheet`,
          intro: "n8n didn't confirm this lead, so check it there. If it's missing, please send the video yourself.",
          fields: [
            ["Name", name],
            ["Email", email],
            ["Video link", videoLink],
          ],
          replyEmail: email,
          meta: [["Sent", new Date().toUTCString()]],
        }),
      }).catch((problem) => console.error("[christmas-gift] The n8n warning failed:", problem));
    }
  };
  await Promise.all([thankYou, handOver()]);

  // Readable by the page, which shows the countdown and then the limit message.
  jar.set(LIMIT_COOKIE, String(Date.now()), {
    path: "/",
    maxAge: COOKIE_DAYS * 24 * 60 * 60,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return Response.json({ success: true });
}
