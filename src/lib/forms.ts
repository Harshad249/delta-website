// Shared limits and checks for the enquiry and careers forms (used on both client and server).

// Hosting platforms such as Vercel cap request bodies at about 4.5 MB, so keep uploads under 4 MB.
export const MAX_UPLOAD_MB = 4;
export const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024;

export const DRAWING_EXTENSIONS = ["pdf", "dwg", "dxf", "step", "stp", "igs", "iges", "jpg", "jpeg", "png", "zip"];
export const CV_EXTENSIONS = ["pdf", "doc", "docx"];

export const extOf = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";

export function checkFile(file: File | null, allowed: string[]): string | null {
  if (!file || file.size === 0) return null;
  if (!allowed.includes(extOf(file.name))) return `Please upload one of: ${allowed.join(", ").toUpperCase()}.`;
  if (file.size > MAX_UPLOAD_BYTES) return `The file is larger than ${MAX_UPLOAD_MB} MB. Please compress it, or email it to us instead.`;
  return null;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isPhone = (v: string) => v.replace(/[^\d]/g, "").length >= 8;
