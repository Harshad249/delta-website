import { fieldsTable, recipients, sendEmail } from "@/lib/email";
import { CV_EXTENSIONS, checkFile, isEmail, isPhone } from "@/lib/forms";
import { saveSubmission } from "@/lib/submissions";

const str = (f: FormData, k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }
  if (str(form, "website")) return Response.json({ ok: true });

  const d = {
    position: str(form, "position", 120),
    name: str(form, "name", 120),
    email: str(form, "email", 160),
    phone: str(form, "phone", 40),
    qualification: str(form, "qualification", 200),
    experience: str(form, "experience", 80),
    noticePeriod: str(form, "noticePeriod", 80),
    currentCtc: str(form, "currentCtc", 80),
    expectedCtc: str(form, "expectedCtc", 80),
    message: str(form, "message", 3000),
  };

  const errors: Record<string, string> = {};
  if (!d.position) errors.position = "Please enter the position you are applying for.";
  if (!d.name) errors.name = "Please enter your name.";
  if (!isEmail(d.email)) errors.email = "Please enter a valid email address.";
  if (!isPhone(d.phone)) errors.phone = "Please enter a valid phone number.";
  if (!d.qualification) errors.qualification = "Please enter your qualification.";

  const file = form.get("cv");
  const cv = file instanceof File && file.size > 0 ? file : null;
  if (!cv) errors.cv = "Please attach your CV.";
  const fileError = checkFile(cv, CV_EXTENSIONS);
  if (fileError) errors.cv = fileError;

  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const cvBuffer = cv ? Buffer.from(await cv.arrayBuffer()) : undefined;
  const saved = await saveSubmission("applications", { ...d }, cv && cvBuffer ? { field: "cv", kind: "cv", file: cv, buffer: cvBuffer } : undefined);

  const result = await sendEmail({
    to: recipients.careers(),
    subject: `Job application: ${d.position} – ${d.name}`,
    replyTo: d.email,
    html: `<h2 style="font-family:Arial,sans-serif;color:#0f2447">New job application</h2>${fieldsTable([
      ["Position", d.position],
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Qualification", d.qualification],
      ["Total experience", d.experience],
      ["Notice period", d.noticePeriod],
      ["Current CTC", d.currentCtc],
      ["Expected CTC", d.expectedCtc],
      ["Message", d.message],
      ["CV", cv ? `${cv.name} (attached)` : undefined],
    ])}`,
    attachments: cv && cvBuffer ? [{ filename: cv.name, content: cvBuffer }] : undefined,
  });

  if (!result.ok && !saved) return Response.json({ ok: false, error: result.error }, { status: 502 });
  return Response.json({ ok: true });
}
