// Quote / contact form: emails the studio (MAIL_TO) and sends the visitor a
// "thanks, we'll be in touch" auto-reply. SMTP settings live in .env.
import { quoteAutoReply, teamEmail } from "@/lib/email-templates";
import { clean, clientIp, isEmail, sendToTeam, sendToVisitor } from "@/lib/mailer";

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
  const budget = clean(body.budget, 80);
  // Landing pages without prices don't ask for a budget.
  const needsBudget = body.source !== "Landing page form";
  if (!name || !isEmail(email) || (needsBudget && !budget)) {
    return Response.json(
      {
        success: false,
        error: `Please add your name${needsBudget ? ", a valid email and your budget" : " and a valid email"}.`,
      },
      { status: 400 }
    );
  }

  // The brief is required on the quote page, optional in the contact form.
  if (body.source === "Get a quote page" && !clean(body.message, 5000)) {
    return Response.json({ success: false, error: "Please tell us about your project." }, { status: 400 });
  }

  const data = {
    name,
    email,
    phone: clean(body.phone, 40),
    budget,
    kind: clean(body.kind, 80),
    video: clean(body.video, 80),
    service: clean(body.service, 120),
    message: clean(body.message, 5000),
    source: clean(body.source, 80) || "Contact form",
    page: clean(body.page, 300),
  };

  // What the enquiry is about, for the subject line.
  const topic = (data.service !== "Not sure yet" && data.service) || data.video || data.kind;

  const team = teamEmail({
    title: `${data.name}${topic ? ` · ${topic}` : ""}`,
    intro: `${data.name} sent a quote request from the ${data.source.toLowerCase()}.`,
    fields: [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      // Only rows the form actually sent: the page's service, the video type and,
      // for custom videos, which video.
      ...(data.service && data.service !== "Not sure yet" ? [["Interested in", data.service]] : []),
      ...(data.kind ? [["Video type", data.kind]] : []),
      ...(data.video ? [["Video", data.video]] : []),
      ...(data.budget ? [[data.kind.startsWith("AI") ? "Plan" : "Budget", data.budget]] : []),
    ],
    long: { label: "Brief", value: data.message },
    replyEmail: data.email,
    meta: [
      ["Page", data.page],
      ["IP", clientIp(req)],
      ["Sent", new Date().toUTCString()],
    ],
  });

  try {
    await sendToTeam({
      subject: `New enquiry: ${data.name}${topic ? ` (${topic})` : ""}`,
      replyTo: { name: data.name, address: data.email },
      ...team,
    });
  } catch (error) {
    console.error("[contact] Could not email the team:", error);
    return Response.json({ success: false, error: "We couldn't send your message." }, { status: 500 });
  }

  // The lead is safe once the team has it; a failed auto-reply shouldn't show an error.
  try {
    await sendToVisitor({ to: { name: data.name, address: data.email }, ...quoteAutoReply(data) });
  } catch (error) {
    console.error("[contact] Auto-reply failed:", error);
  }

  return Response.json({ success: true });
}
