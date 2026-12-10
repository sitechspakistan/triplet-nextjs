// Demo Script Kit form: tells the studio (MAIL_TO) about the new lead and sends
// the visitor the kit email (with a download link when KIT_URL is set).
import { kitAutoReply, teamEmail } from "@/lib/email-templates";
import { clean, clientIp, isEmail, kitUrl, sendToTeam, sendToVisitor } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden "website" field: people never see it, spam bots fill it in. Pretend it worked.
  if (clean(body.website)) return Response.json({ success: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 254);
  if (!isEmail(email)) {
    return Response.json({ success: false, error: "Please enter a valid email." }, { status: 400 });
  }
  const topic = clean(body.topic, 120);
  const page = clean(body.page, 300);

  const team = teamEmail({
    title: `Demo Script Kit: ${name || email}`,
    intro: `${name || "Someone"} requested the free Demo Script Kit.`,
    fields: [
      ["Name", name],
      ["Email", email],
      ["Working on", topic],
      [
        "Kit sent",
        kitUrl() ? "Yes, download link in the auto-reply" : "No. KIT_URL isn't set, so please send it manually",
      ],
    ],
    replyEmail: email,
    meta: [
      ["Page", page],
      ["IP", clientIp(req)],
      ["Sent", new Date().toUTCString()],
    ],
  });

  try {
    await sendToTeam({ subject: `Kit request: ${name || email}`, replyTo: { name, address: email }, ...team });
  } catch (error) {
    console.error("[kit] Could not email the team:", error);
    return Response.json({ success: false, error: "We couldn't send your request." }, { status: 500 });
  }

  try {
    await sendToVisitor({ to: { name, address: email }, ...kitAutoReply({ name, kitUrl: kitUrl() }) });
  } catch (error) {
    console.error("[kit] Auto-reply failed:", error);
  }

  return Response.json({ success: true });
}
