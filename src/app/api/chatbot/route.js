// Chatbot leads (the chatbot is switched off for now; see the layouts).
// Uses the same SMTP settings and team template as the other forms.
import { teamEmail } from "@/lib/email-templates";
import { clean, clientIp, isEmail, sendToTeam } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const { service, serviceLabel, answers } = await req.json();
    if (!service || !answers || typeof answers !== "object") {
      return Response.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // Rough location from the visitor's IP (free, no key). Skipped if it fails.
    const ip = clientIp(req);
    let location = "";
    try {
      const geo = await (
        await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?fields=city,country,status`)
      ).json();
      if (geo.status === "success") location = `${geo.city}, ${geo.country}`;
    } catch {}

    const label = clean(serviceLabel || service, 120);
    const name = clean(answers.name, 120);
    const email = clean(answers.email, 254);
    const fields = Object.entries(answers)
      .slice(0, 30)
      .map(([key, value]) => [
        key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        clean(String(value ?? ""), 2000),
      ]);

    const team = teamEmail({
      title: `${name || "Chatbot lead"} · ${label}`,
      intro: `New lead from the website chatbot about ${label}.`,
      fields: [["Service", label], ...fields],
      replyEmail: isEmail(email) ? email : "",
      meta: [
        ["Location", location],
        ["IP", ip],
        ["Sent", new Date().toUTCString()],
      ],
    });

    await sendToTeam({
      subject: `New chatbot lead: ${label} (${name || "Unknown"})`,
      replyTo: isEmail(email) ? email : undefined,
      ...team,
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("[chatbot] Could not email the team:", error);
    return Response.json({ success: false, error: "Could not send." }, { status: 500 });
  }
}
