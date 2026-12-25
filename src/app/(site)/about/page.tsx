import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/home/CtaBand";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { aboutPage } from "@/content/pages";
import { about, company } from "@/content/site";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "DMQS is an ISO 9001:2015 certified inspection and quality company in Bhosari MIDC, Pune, established in 2016. Our vision, values and quality policy.",
};

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true" className="mt-0.5 shrink-0 text-accent">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About DMQS"
        title="Dimensional measurement and quality, under one roof"
        intro={`An ${company.certification} certified inspection company serving aerospace, automotive, defence, medical and appliance manufacturers since ${company.founded}.`}
        crumbs={[{ label: "About Us" }]}
      />

      <section className="mx-auto grid max-w-[1280px] items-center gap-14 px-6 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Who we are" title="Delta Metrological & Quality Solutions" />
          <div className="mt-6 space-y-5 font-body text-base leading-[1.85] text-muted">
            {aboutPage.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <Link href="/equipment" className="mt-7 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
            See our equipment <ArrowRight size={14} />
          </Link>
        </div>
        <div className="relative mx-4 lg:mx-0">
          <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-accent" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
            <Photo src={about.image} alt={about.imageAlt} label="About photo" sizes="(min-width:1024px) 600px, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-6 md:grid-cols-3">
          <div className="rounded-2xl bg-brand-dark p-8 text-white md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e7b8c8]">Our vision</p>
            <p className="mt-4 text-xl font-semibold leading-snug">{aboutPage.vision}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-8 md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Our core values</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {aboutPage.values.map((v) => (
                <li key={v} className="flex items-start gap-2.5 font-body text-[15px] text-ink"><Check />{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Commitment" title="Quality policy" />
          <p className="mt-5 font-body leading-relaxed text-muted">{aboutPage.qualityPolicyIntro}</p>
          <div className="mt-8 rounded-2xl border border-line p-6">
            <p className="text-sm font-semibold text-brand-dark">Certifications</p>
            <ul className="mt-3 space-y-2 font-body text-[15px] text-muted">
              <li className="flex gap-2.5"><Check />DMQS: {company.certification} certified</li>
              <li className="flex gap-2.5"><Check />{aboutPage.sisterConcern}</li>
            </ul>
          </div>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {aboutPage.qualityPolicy.map((q, i) => (
            <li key={q} className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(15,36,71,0.06)]">
              <span className="text-2xl font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-body text-[15px] leading-relaxed text-ink">{q}</p>
            </li>
          ))}
        </ol>
      </section>

      <ClientsMarquee />
      <CtaBand />
    </>
  );
}
