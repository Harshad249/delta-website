import { autoReplyEnabled, escapeHtml, fieldsTable, recipients, sendEmail } from "@/lib/email";
import { DRAWING_EXTENSIONS, checkFile, isEmail, isPhone } from "@/lib/forms";
import { getCompany } from "@/lib/cms";
import { saveSubmission } from "@/lib/submissions";

const str = (f: FormData, k: string, max = 2000) => String(f.get(k) ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field
  if (str(form, "website")) return Response.json({ ok: true });

  const data = {
    name: str(form, "name", 120),
    company: str(form, "company", 160),
    email: str(form, "email", 160),
    phone: str(form, "phone", 40),
    service: str(form, "service", 120),
    message: str(form, "message", 5000),
    page: str(form, "page", 300),
  };

  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!isEmail(data.email)) errors.email = "Please enter a valid email address.";
  if (!isPhone(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.message.length < 5) errors.message = "Please tell us a little about your requirement.";

  const file = form.get("drawing");
  const drawing = file instanceof File && file.size > 0 ? file : null;
  const fileError = checkFile(drawing, DRAWING_EXTENSIONS);
  if (fileError) errors.drawing = fileError;

  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const fileBuffer = drawing ? Buffer.from(await drawing.arrayBuffer()) : undefined;
  const attachments = drawing && fileBuffer ? [{ filename: drawing.name, content: fileBuffer }] : undefined;

  // 1. Save to the admin inbox
  const saved = await saveSubmission("enquiries", { ...data }, drawing && fileBuffer ? { field: "drawing", kind: "drawing", file: drawing, buffer: fileBuffer } : undefined);

  const html = `<h2 style="font-family:Arial,sans-serif;color:#0f2447">New website enquiry</h2>${fieldsTable([
    ["Name", data.name],
    ["Company", data.company],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", data.service],
    ["Message", data.message],
    ["Drawing", drawing ? `${drawing.name} (attached)` : undefined],
    ["Sent from", data.page],
  ])}`;

  // 2. Email the team
  const result = await sendEmail({
    to: recipients.enquiry(),
    subject: `Enquiry: ${data.service || "General"} – ${data.name}${data.company ? ` (${data.company})` : ""}`,
    html,
    replyTo: data.email,
    attachments,
  });

  // Succeed if the enquiry reached the inbox or the email went out
  if (!result.ok && !saved) return Response.json({ ok: false, error: result.error }, { status: 502 });

  if (autoReplyEnabled()) {
    const company = await getCompany();
    await sendEmail({
      to: data.email,
      subject: "We received your enquiry – Delta Metrological & Quality Solutions",
      replyTo: company.email,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1c2433;line-height:1.6">
        <p>Dear ${escapeHtml(data.name)},</p>
        <p>Thank you for contacting Delta Metrological &amp; Quality Solutions. We have received your enquiry${data.service ? ` about <strong>${escapeHtml(data.service)}</strong>` : ""} and our team will get back to you shortly.</p>
        <p>For anything urgent, call us on ${company.phones.map((p) => p.display).join(" or ")}.</p>
        <p>Regards,<br>Delta Metrological &amp; Quality Solutions<br>${escapeHtml(company.address.street)}, ${escapeHtml(company.address.locality)} ${company.address.postalCode}</p>
      </div>`,
    });
  }

  return Response.json({ ok: true, simulated: "simulated" in result ? result.simulated : undefined });
}
