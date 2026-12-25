"use client";

import { useId, useState } from "react";

const inputCls =
  "w-full rounded-lg border bg-white px-4 py-3 font-body text-[15px] text-ink placeholder:text-[#8a93a5] transition-colors focus:outline-none focus:ring-2 focus:ring-accent/30";

type Base = { label: string; name: string; required?: boolean; error?: string; hint?: string };

export function Field({ label, name, required, error, hint, type = "text", ...rest }: Base & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-dark">
        {label} {required && <span className="text-accent" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={`${inputCls} ${error ? "border-accent" : "border-line focus:border-accent"}`}
        {...rest}
      />
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-accent">{error}</p>}
    </div>
  );
}

export function TextArea({ label, name, required, error, ...rest }: Base & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-dark">
        {label} {required && <span className="text-accent" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        required={required}
        rows={5}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${inputCls} resize-y ${error ? "border-accent" : "border-line focus:border-accent"}`}
        {...rest}
      />
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-accent">{error}</p>}
    </div>
  );
}

export function Select({ label, name, options, required, error, defaultValue }: Base & { options: string[]; defaultValue?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-dark">
        {label} {required && <span className="text-accent" aria-hidden="true">*</span>}
      </label>
      <select id={id} name={name} required={required} defaultValue={defaultValue ?? ""} className={`${inputCls} ${error ? "border-accent" : "border-line focus:border-accent"}`}>
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-sm text-accent">{error}</p>}
    </div>
  );
}

export function FileField({
  label,
  name,
  required,
  error,
  hint,
  accept,
  onLocalError,
}: Base & { accept: string; onLocalError?: (file: File | null) => string | null }) {
  const id = useId();
  const [fileName, setFileName] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const shown = localError ?? error;
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-brand-dark">
        {label} {required && <span className="text-accent" aria-hidden="true">*</span>}
      </span>
      <label
        htmlFor={id}
        className={`flex cursor-pointer items-center gap-4 rounded-lg border-2 border-dashed px-4 py-4 transition-colors hover:border-accent hover:bg-accent-50/40 ${
          shown ? "border-accent" : "border-line"
        }`}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
        </span>
        <span className="min-w-0 font-body text-sm">
          <span className="block truncate font-semibold text-brand-dark">{fileName ?? "Choose a file"}</span>
          <span className="text-muted">{hint}</span>
        </span>
      </label>
      <input
        id={id}
        name={name}
        type="file"
        accept={accept}
        required={required}
        className="sr-only"
        aria-invalid={Boolean(shown) || undefined}
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          setFileName(f?.name ?? null);
          setLocalError(onLocalError ? onLocalError(f) : null);
        }}
      />
      {shown && <p className="mt-1.5 text-sm text-accent">{shown}</p>}
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ busy, children }: { busy: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 font-semibold text-white shadow-[0_8px_20px_rgba(123,30,58,0.3)] transition-colors hover:bg-accent-dark disabled:cursor-wait disabled:opacity-70"
    >
      {busy && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
    </button>
  );
}

export function SuccessPanel({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  return (
    <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-brand-50 p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <h3 className="text-xl font-bold text-brand-dark">{title}</h3>
      <p className="font-body text-muted">{text}</p>
      <button type="button" onClick={onReset} className="text-sm font-semibold text-accent hover:underline">
        Send another
      </button>
    </div>
  );
}
