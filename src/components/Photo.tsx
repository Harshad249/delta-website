import Image from "next/image";

type PhotoProps = {
  src?: string;
  alt: string;
  /** Shown in the placeholder until a real image is added. */
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
  tone?: "light" | "dark";
};

/**
 * Shows the real image when `src` is set, otherwise a labelled placeholder of the same size.
 * The parent must be `relative` and sized (e.g. with an aspect ratio).
 */
export function Photo({ src, alt, label, className = "", sizes = "100vw", priority, fit = "cover", tone = "light" }: PhotoProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`${fit === "cover" ? "object-cover" : "object-contain p-3"} ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 flex items-center justify-center p-3 text-center text-sm ${
        tone === "dark" ? "bg-brand text-brand-100" : "bg-brand-100 text-brand"
      } ${className}`}
    >
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
