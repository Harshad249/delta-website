"use client";

import { useState } from "react";
import { CV_EXTENSIONS, MAX_UPLOAD_MB, checkFile } from "@/lib/forms";
import { trackEvent } from "../Analytics";
import { Field, FileField, Honeypot, SubmitButton, SuccessPanel, TextArea } from "./Fields";

export function CareerForm() {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setErrors({});
    setFormError(null);
    try {
      const res = await fetch("/api/careers", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        trackEvent("job_application", { position: String(fd.get("position") || "") });
        setDone(true);
      }
      else if (json.errors) setErrors(json.errors);
      else setFormError(json.error ?? "Something went wrong.");
    } catch {
      setFormError("Could not send. Please check your connection.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <SuccessPanel
        title="Thank you for applying"
        text="We’ve received your application and will contact you if your profile matches an opening."
        onReset={() => {
          setDone(false);
          setFormKey((k) => k + 1);
        }}
      />
    );
  }

  return (
    <form key={formKey} onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <div className="sm:col-span-2">
        <Field label="Position applied for" name="position" required error={errors.position} placeholder="e.g. Quality Engineer, CMM Programmer" />
      </div>
      <Field label="Name" name="name" required autoComplete="name" error={errors.name} />
      <Field label="Email" name="email" type="email" required autoComplete="email" error={errors.email} />
      <Field label="Mobile" name="phone" type="tel" required autoComplete="tel" error={errors.phone} />
      <Field label="Qualification" name="qualification" required error={errors.qualification} placeholder="e.g. B.E. Mechanical" />
      <Field label="Total work experience" name="experience" placeholder="e.g. 3 years" />
      <Field label="Notice period" name="noticePeriod" placeholder="e.g. 30 days" />
      <Field label="Current CTC" name="currentCtc" placeholder="e.g. 4.5 LPA" />
      <Field label="Expected CTC" name="expectedCtc" placeholder="e.g. 5.5 LPA" />
      <div className="sm:col-span-2">
        <FileField
          label="CV"
          name="cv"
          required
          accept={CV_EXTENSIONS.map((e) => `.${e}`).join(",")}
          hint={`PDF, DOC or DOCX, up to ${MAX_UPLOAD_MB} MB`}
          error={errors.cv}
          onLocalError={(f) => checkFile(f, CV_EXTENSIONS)}
        />
      </div>
      <div className="sm:col-span-2">
        <TextArea label="Anything else? (optional)" name="message" rows={3} />
      </div>
      {formError && <p role="alert" className="rounded-lg bg-accent-50 px-4 py-3 text-sm text-accent sm:col-span-2">{formError}</p>}
      <div className="sm:col-span-2">
        <SubmitButton busy={busy}>{busy ? "Sending…" : "Submit application"}</SubmitButton>
      </div>
    </form>
  );
}
