type Props = {
  eyebrow: string;
  title: string;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

/** Small burgundy label + large heading, used at the top of each section. */
export function SectionHeading({ eyebrow, title, id, align = "left", tone = "light" }: Props) {
  const center = align === "center";
  return (
    <div className={center ? "text-center" : ""}>
      <p
        className={`mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${
          tone === "dark" ? "text-[#e7b8c8]" : "text-accent"
        }`}
      >
        <span aria-hidden="true" className={`h-0.5 w-8 ${tone === "dark" ? "bg-[#e7b8c8]" : "bg-accent"}`} />
        {eyebrow}
        {center && <span aria-hidden="true" className={`h-0.5 w-8 ${tone === "dark" ? "bg-[#e7b8c8]" : "bg-accent"}`} />}
      </p>
      <h2 id={id} className={`text-[28px] font-bold leading-tight sm:text-[36px] ${tone === "dark" ? "text-white" : "text-brand-dark"}`}>
        {title}
      </h2>
    </div>
  );
}
