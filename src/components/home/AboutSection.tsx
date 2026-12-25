import Link from "next/link";
import { about, company } from "@/content/site";
import { Photo } from "../Photo";
import { SectionHeading } from "../SectionHeading";
import { ChevronRight } from "../icons";

const equipment = ["Coordinate Measuring Machine (CMM)", "Vision measuring system", "Contour tester", "Surface roughness tester", "Laser tracker"];

export function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white" aria-labelledby="about-heading">
      <div aria-hidden="true" className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-6 py-20 lg:grid-cols-2">
        <div className="relative order-2 mx-4 lg:order-1 lg:mx-0">
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-full w-full rounded-2xl border-2 border-accent-light" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
            <Photo src={about.image} alt={about.imageAlt} label="Measurement photo" tone="dark" sizes="(min-width:1024px) 600px, 100vw" />
          </div>
          <div className="absolute -right-3 -top-5 rounded-xl bg-accent px-5 py-4 shadow-[0_12px_30px_rgba(0,0,0,0.3)] sm:-right-6">
            <p className="text-2xl font-bold leading-none">{company.founded}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-white/85">Established</p>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <SectionHeading eyebrow="Who we are" title="About Us" id="about-heading" tone="dark" />
          <p className="mb-5 mt-6 font-body text-base leading-[1.85] text-white/85">{about.paragraphs[0]}</p>
          <p className="mb-4 font-body text-base leading-[1.85] text-white/85">Our lab is equipped with high-precision measuring equipment:</p>
          <ul className="mb-8 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {equipment.map((e) => (
              <li key={e} className="flex items-start gap-2.5 font-body text-[15px] text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e7b8c8" strokeWidth="2.6" aria-hidden="true" className="mt-0.5 shrink-0">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {e}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            More about DMQS <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
