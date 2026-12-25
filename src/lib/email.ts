// Sends email through the Resend HTTP API (https://resend.com). No SDK needed.
//
// Environment variables (.env.local, and in your hosting settings):
//   RESEND_API_KEY   API key from resend.com
//   ENQUIRY_TO       where enquiries go (default info@deltametrology.in); comma-separate several
//   CAREERS_TO       where job applications go (default: ENQUIRY_TO)
//   EMAIL_FROM       sender, e.g. "DMQS Website <website@deltametrology.in>" (domain must be verified in Resend).
//                    Without it, Resend's test sender is used, which can only deliver to your own Resend account email.
//   AUTO_REPLY       "true" to send customers a confirmation email (needs EMAIL_FROM on a verified domain)

export type Attachment = { filename: string; content: Buffer };

type SendArgs = {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: Attachment[];
};

export type SendResult = { ok: true; simulated?: boolean } | { ok: false; error: string };

const DEFAULT_TO = "info@deltametrology.in";

export const recipients = {
  enquiry: () => splitList(process.env.ENQUIRY_TO) ?? [DEFAULT_TO],
  careers: () => splitList(process.env.CAREERS_TO) ?? splitList(process.env.ENQUIRY_TO) ?? [DEFAULT_TO],
};

export const autoReplyEnabled = () => process.env.AUTO_REPLY === "true" && Boolean(process.env.EMAIL_FROM);

function splitList(v?: string) {
  const list = v?.split(",").map((s) => s.trim()).filter(Boolean);
  return list && list.length ? list : undefined;
}

export async function sendEmail({ to, subject, html, replyTo, attachments }: SendArgs): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      // Lets the forms be tested locally before email is set up.
      console.info(`\n[email not sent: RESEND_API_KEY missing]\nTo: ${[to].flat().join(", ")}\nSubject: ${subject}\nAttachments: ${attachments?.map((a) => a.filename).join(", ") || "none"}\n`);
      return { ok: true, simulated: true };
    }
    return { ok: false, error: "Email is not configured on the server." };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "DMQS Website <onboarding@resend.dev>",
      to: [to].flat(),
      subject,
      html,
      reply_to: replyTo,
      attachments: attachments?.map((a) => ({ filename: a.filename, content: a.content.toString("base64") })),
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Resend error", res.status, body);
    return { ok: false, error: "The email service rejected the message." };
  }
  return { ok: true };
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** A simple two-column table of form fields for notification emails. */
export function fieldsTable(rows: [string, string | undefined][]) {
  const tr = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e3e7ee;background:#f5f7fb;font-weight:600;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e3e7ee;white-space:pre-wrap">${escapeHtml(v!)}</td></tr>`,
    )
    .join("");
  return `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;color:#1c2433">${tr}</table>`;
}
