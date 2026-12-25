"use client";

import { useState } from "react";
import { DRAWING_EXTENSIONS, MAX_UPLOAD_MB, checkFile } from "@/lib/forms";
import { trackEvent } from "../Analytics";
import { Field, FileField, Honeypot, Select, SubmitButton, SuccessPanel, TextArea } from "./Fields";

type Props = {
  serviceNames: string[];
  defaultService?: string;
  phone: string;
  email: string;
};

export function EnquiryForm({ serviceNames, defaultService, phone, email }: Props) {
  const serviceOptions = [...serviceNames, "Products (gauges & fixtures)", "Other"];
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("page", window.location.pathname);
    const fileErr = checkFile(fd.get("drawing") as File | null, DRAWING_EXTENSIONS);
    if (fileErr) {
      setErrors({ drawing: fileErr });
      return;
    }
    setBusy(true);
    setErrors({});
    setFormError(null);
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        trackEvent("generate_lead", { service: String(fd.get("service") || "General"), page: window.location.pathname });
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
        title="Thank you, we’ve received your enquiry"
        text={`Our team will get back to you shortly. For anything urgent, call ${phone}.`}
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
      <Field label="Name" name="name" required autoComplete="name" error={errors.name} />
      <Field label="Company" name="company" autoComplete="organization" error={errors.company} />
      <Field label="Email" name="email" type="email" required autoComplete="email" error={errors.email} />
      <Field label="Phone" name="phone" type="tel" required autoComplete="tel" error={errors.phone} />
      <div className="sm:col-span-2">
        <Select label="Service" name="service" options={serviceOptions} defaultValue={defaultService} error={errors.service} />
      </div>
      <div className="sm:col-span-2">
        <TextArea
          label="Your requirement"
          name="message"
          required
          placeholder="Part description, material, quantity, tolerances, where the inspection is needed…"
          error={errors.message}
        />
      </div>
      <div className="sm:col-span-2">
        <FileField
          label="Drawing or file (optional)"
          name="drawing"
          accept={DRAWING_EXTENSIONS.map((e) => `.${e}`).join(",")}
          hint={`PDF, DWG, DXF, STEP, IGES, JPG, PNG or ZIP, up to ${MAX_UPLOAD_MB} MB`}
          error={errors.drawing}
          onLocalError={(f) => checkFile(f, DRAWING_EXTENSIONS)}
        />
      </div>
      {formError && (
        <p role="alert" className="rounded-lg bg-accent-50 px-4 py-3 text-sm text-accent sm:col-span-2">
          {formError} You can also email us at{" "}
          <a href={`mailto:${email}`} className="font-semibold underline">{email}</a>.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <SubmitButton busy={busy}>{busy ? "Sending…" : "Send enquiry"}</SubmitButton>
        <p className="font-body text-xs text-muted">We use your details only to reply to this enquiry.</p>
      </div>
    </form>
  );
}
