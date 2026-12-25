import Link from "next/link";
import { ChevronRight } from "./icons";

type Crumb = { label: string; href?: string };

type Props = {
  title: string;
  eyebrow?: string;
  intro?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

/** Navy page header used at the top of every inner page. */
export function PageHero({ title, eyebrow, intro, crumbs = [], children }: Props) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-[380px] w-[380px] rounded-full bg-accent/25 blur-3xl" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="relative mx-auto max-w-[1280px] px-6 pb-16 pt-12 sm:pb-20 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            {trail.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} className="text-white/40" />}
                {c.href && i < trail.length - 1 ? (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span aria-current={i === trail.length - 1 ? "page" : undefined} className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <p className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e7b8c8]">
            <span aria-hidden="true" className="h-0.5 w-8 bg-[#e7b8c8]" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-[820px] text-[32px] font-bold leading-tight sm:text-[46px]">{title}</h1>
        {intro && <p className="mt-4 max-w-[720px] font-body text-base leading-relaxed text-white/80 sm:text-lg">{intro}</p>}
        {children}
      </div>
      <div aria-hidden="true" className="h-1.5 bg-accent" />
    </section>
  );
}
