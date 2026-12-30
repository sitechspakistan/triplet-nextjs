// The free New Year video: emails us the lead with a link to the video, and sends the visitor
// a thank-you. n8n then adds them to our Google Sheet and has their video emailed a few minutes
// later, through /api/christmas-gift/deliver. Used by /new-year/create.
import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { BLENDS, CAMPAIGN, DELIVERY_MINUTES, LOOKS, NAME_LIMIT } from "@/data/new-year";
import { automationReady, sendToN8n } from "@/lib/automation";
import { videoLeadEmail, videoRequestReply } from "@/lib/email-templates";
import { SITE_URL, clean, isEmail, sendToTeam, sendToVisitor } from "@/lib/mailer";
import { findVideo, storageReady } from "@/lib/video-storage";

export const runtime = "nodejs";
export const maxDuration = 60;

const COOKIE_DAYS = 60;

// TEMPORARY, for testing: our copies go here instead of to MAIL_TO. Set to "" to go back.
const TEST_INBOX = "webefytoday@gmail.com";

const fail = (error, status, extra) => Response.json({ success: false, error, ...extra }, { status });

/** Bytes of the visitor's logo, or null when it's missing, too large or not a PNG. */
async function logoFile(file) {
  if (!file || typeof file === "string" || !file.size || file.size > 1e6) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  return bytes.toString("latin1", 1, 4) === "PNG" ? bytes : null;
}

/** Our private page for making a video by hand. Off until SANTA_KEY is set. */
function workshopLink(look) {
  const key = process.env.SANTA_KEY?.trim();
  if (!key) return undefined;
  return {
    label: "Make it here",
    href: `${SITE_URL}/new-year/workshop?key=${encodeURIComponent(key)}&look=${look.id}`,
  };
}

/** The visitor's choices in words, so we can repeat them by hand. */
function choices(form) {
  const blend = BLENDS.find(({ id }) => id === form.get("blend")) ?? BLENDS[0];
  const size = Math.min(130, Math.max(50, Math.round(Number(form.get("size"))) || 100));
  const on = (key) => (form.get(key) === "true" ? "on" : "off");
  return `${blend.name}, size ${size}, color shadow ${on("shadow")}, tilt ${on("tilt")}, remove background ${on("removeBackground")}`;
}

export async function POST(req) {
  const jar = await cookies();
  if (jar.has(CAMPAIGN.cookie)) return fail("You've already used your free video.", 429, { limit: true });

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
  const name = field("name", NAME_LIMIT);
  const email = field("email", 254);
  const page = field("page", 300);
  const look = LOOKS.find(({ id }) => id === form.get("template"));
  if (!name || !isEmail(email) || !look) return fail("Please add your name and a valid email.", 400);

  const logo = await logoFile(form.get("logo"));
  // Already uploaded by the browser: only pass on links to our own storage.
  const uploaded = clean(form.get("videoUrl"), 500);
  let videoLink = "";
  if (uploaded && storageReady()) {
    try {
      const found = await findVideo(uploaded);
      if (found.folder === CAMPAIGN.id) videoLink = found.url;
    } catch (error) {
      console.error("[new-year] Could not find the uploaded video:", error);
    }
  }
  // n8n only sends finished videos; the others need us first.
  const automatic = automationReady() && Boolean(videoLink);
  const replyTo = { name, address: email };

  let note = `This video will be sent to the customer automatically within ${DELIVERY_MINUTES} minutes.`;
  if (!videoLink) {
    note = `There is no video, so nothing will be sent automatically. Please make it by hand with the attached logo. Look: ${look.name}. Logo: ${choices(form)}.`;
  } else if (!automatic) {
    note = "Automatic sending is not set up, so please send this link to the customer.";
  }

  try {
    await sendToTeam({
      testInbox: TEST_INBOX,
      subject: `New Year video lead: ${name}${videoLink ? "" : " · video missing"}`,
      replyTo,
      // Only needed when we have to make the video ourselves.
      files: !videoLink && logo ? [{ filename: "logo.png", content: logo, contentType: "image/png" }] : [],
      ...videoLeadEmail({
        occasion: "new-year",
        name,
        email,
        note,
        link: videoLink ? { label: "Video", href: videoLink } : workshopLink(look),
      }),
    });
  } catch (error) {
    console.error("[new-year] Could not email the team:", error);
    return fail("We couldn't send your video.", 500);
  }

  // The lead is safe once the team has it, so nothing below shows the visitor an error.
  const thankYou = sendToVisitor({
    to: replyTo,
    ...videoRequestReply({ occasion: "new-year", name, minutes: DELIVERY_MINUTES, seconds: 12 }),
  }).catch((error) => console.error("[new-year] Thank-you email failed:", error));

  const handOver = async () => {
    if (!automationReady()) return;
    try {
      await sendToN8n({
        id: randomUUID(),
        name,
        email,
        company: "",
        page,
        style: `New Year (${look.name})`,
        videoUrl: videoLink,
        automatic,
      });
    } catch (error) {
      console.error("[new-year] Could not hand the lead to n8n:", error);
      await sendToTeam({
        testInbox: TEST_INBOX,
        subject: `Check n8n: ${name} (New Year video)`,
        replyTo,
        ...videoLeadEmail({
          occasion: "new-year",
          name,
          email,
          note: "n8n didn't confirm this lead, so check the Google Sheet. If it's missing there, please send the video yourself.",
          link: videoLink ? { label: "Video", href: videoLink } : undefined,
        }),
      }).catch((problem) => console.error("[new-year] The n8n warning failed:", problem));
    }
  };
  await Promise.all([thankYou, handOver()]);

  // Readable by the page, which shows the countdown and then the limit message.
  jar.set(CAMPAIGN.cookie, String(Date.now()), {
    path: "/",
    maxAge: COOKIE_DAYS * 24 * 60 * 60,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  return Response.json({ success: true });
}
