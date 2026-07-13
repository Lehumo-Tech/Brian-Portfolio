import nodemailer from "nodemailer";

/**
 * Email forwarding for the portfolio contact terminal.
 *
 * Sends visitor messages to Brian's inbox (jaytmokwena@gmail.com) via Gmail
 * SMTP. Requires two env vars:
 *   - SMTP_USER   (the Gmail address to send FROM, e.g. jaytmokwena@gmail.com)
 *   - SMTP_PASS   (a Gmail App Password — NOT the account password; see README)
 *
 * If the env vars are missing, email sending is skipped silently and the
 * message is still saved to the database — so the form never breaks.
 */

const DESTINATION_EMAIL = process.env.CONTACT_DEST_EMAIL || "jaytmokwena@gmail.com";
const SENDER_EMAIL = process.env.SMTP_USER || "jaytmokwena@gmail.com";

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (transporter) return transporter;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null; // not configured — skip email gracefully

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
  return transporter;
}

export type ContactPayload = {
  name: string;
  email: string;
  company?: string | null;
  intent?: string | null;
  message: string;
  aiSummary?: string | null;
};

/** Forward a contact submission to Brian's inbox. Returns true on success. */
export async function sendContactEmail(payload: ContactPayload): Promise<boolean> {
  const t = getTransporter();
  if (!t) {
    console.warn("[email] SMTP not configured — skipping email send (message still saved to DB).");
    return false;
  }

  const subject = `Portfolio contact: ${payload.intent ?? "New message"} — ${payload.name}`;
  const text = [
    `New message from your portfolio contact terminal.`,
    ``,
    `Name:    ${payload.name}`,
    `Email:   ${payload.email}`,
    payload.company ? `Company: ${payload.company}` : null,
    `Intent:  ${payload.intent ?? "unspecified"}`,
    payload.aiSummary ? `AI triage: ${payload.aiSummary}` : null,
    ``,
    `Message:`,
    payload.message,
    ``,
    `— Sent from brianmokwena.dev`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; background:#0a0f14; color:#e6f7ff; border:1px solid #1a2a3a; border-radius:12px; overflow:hidden;">
      <div style="background:linear-gradient(90deg,#22d3ee33,#fbbf2433); padding:16px 20px; border-bottom:1px solid #1a2a3a;">
        <strong style="color:#22d3ee;">New portfolio message</strong>
        ${payload.aiSummary ? `<span style="float:right;color:#fbbf24;font-size:13px;">${escapeHtml(payload.aiSummary)}</span>` : ""}
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 20px; color:#7fdfff; width:90px;">Name</td><td style="padding:8px 20px;">${escapeHtml(payload.name)}</td></tr>
        <tr style="background:#0f1620;"><td style="padding:8px 20px; color:#7fdfff;">Email</td><td style="padding:8px 20px;"><a href="mailto:${escapeHtml(payload.email)}" style="color:#34d399;">${escapeHtml(payload.email)}</a></td></tr>
        ${payload.company ? `<tr><td style="padding:8px 20px; color:#7fdfff;">Company</td><td style="padding:8px 20px;">${escapeHtml(payload.company)}</td></tr>` : ""}
        <tr style="background:#0f1620;"><td style="padding:8px 20px; color:#7fdfff;">Intent</td><td style="padding:8px 20px;">${escapeHtml(payload.intent ?? "unspecified")}</td></tr>
      </table>
      <div style="padding:16px 20px;">
        <p style="margin:0 0 6px; color:#7fdfff; font-size:12px; text-transform:uppercase; letter-spacing:0.1em;">Message</p>
        <p style="margin:0; line-height:1.6; white-space:pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
      <div style="padding:12px 20px; background:#0f1620; color:#5a7a8a; font-size:11px; text-align:center;">
        Sent from your immersive 3D portfolio · brianmokwena.dev
      </div>
    </div>
  `;

  try {
    await t.sendMail({
      from: `"Brian Mokwena Portfolio" <${SENDER_EMAIL}>`,
      to: DESTINATION_EMAIL,
      replyTo: payload.email, // replying to the email goes straight to the visitor
      subject,
      text,
      html,
    });
    console.log(`[email] Contact email sent to ${DESTINATION_EMAIL} from ${payload.email}`);
    return true;
  } catch (err) {
    console.error("[email] send failed:", err instanceof Error ? err.message : err);
    return false;
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
