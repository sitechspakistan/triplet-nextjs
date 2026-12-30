// n8n calls this a few minutes after a lead comes in, for both the Christmas and the New Year
// videos, and we email the visitor theirs. Only accepts calls that carry N8N_SECRET.
import { LIMITS } from "@/data/christmas-gift";
import { isFromN8n } from "@/lib/automation";
import { videoReadyEmail } from "@/lib/email-templates";
import { clean, isEmail, sendToVisitor } from "@/lib/mailer";
import { findVideo } from "@/lib/video-storage";

export const runtime = "nodejs";
export const maxDuration = 60;

const fail = (error, status) => Response.json({ success: false, error }, { status });

export async function POST(request) {
  if (!isFromN8n(request)) return fail("Not allowed.", 401);

  let lead;
  try {
    lead = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }
  const line = (value, max) => clean(value, max).replace(/\s+/g, " ");
  const name = line(lead?.name, LIMITS.name);
  const email = line(lead?.email, 254);
  const company = line(lead?.company, LIMITS.company);
  if (!name || !isEmail(email)) return fail("Name or email is missing.", 400);

  let video;
  try {
    video = await findVideo(clean(lead.videoUrl, 500));
  } catch (error) {
    console.error("[christmas-gift] Could not find the video to deliver:", error);
    return fail("The video was not found in our storage.", 404);
  }

  try {
    const occasion = video.folder === "new-year" ? "new-year" : "christmas";
    await sendToVisitor({ to: { name, address: email }, ...videoReadyEmail({ occasion, name, company, video }) });
  } catch (error) {
    console.error("[christmas-gift] Could not email the video:", error);
    return fail("The email could not be sent.", 502);
  }
  return Response.json({ success: true });
}
