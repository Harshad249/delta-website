import type { Media } from "@/payload-types";

/** URL of an upload field value (a populated Media doc), or undefined. */
export function mediaUrl(m: number | Media | null | undefined): string | undefined {
  return m && typeof m === "object" && m.url ? m.url : undefined;
}

export function mediaAlt(m: number | Media | null | undefined, fallback: string): string {
  return m && typeof m === "object" && m.alt ? m.alt : fallback;
}
