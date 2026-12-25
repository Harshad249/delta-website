import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/home/CtaBand";
import { ArrowRight } from "@/components/icons";
import { industries } from "@/content/pages";
import { getClients } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Inspection and quality services for aerospace, automotive, defence, medical, appliance and metals manufacturers in India and abroad.",
};

const icons: Record<string, React.ReactNode> = {
  aerospace: <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
  automotive: <><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.7-3.6A2 2 0 0 0 13.7 6H8.5a2 2 0 0 0-1.6.9L4.6 10.3 3 11.1A2 2 0 0 0 2 12.9V16c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  defence: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  medical: <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7zM3.2 12h6.3l2-3 2 6 2-3h5.3" />,
  appliances: <><rect x="4" y="2" width="16" height="20" rx="2" /><circle cx="12" cy="14" r="4" /><path d="M8 6h.01M11 6h.01" /></>,
  metals: <><path d="M2 20h20M5 20V9l7-5 7 5v11" /><path d="M9 20v-6h6v6" /></>,
};

export default async function IndustriesPage() {
  const clients = await getClients();
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Trusted by manufacturers across sectors"
        intro="We have served aerospace, automotive, defence, medical and appliance manufacturers in India and abroad."
        crumbs={[{ label: "Industries" }]}
      />
      <section className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
        <ul className="grid gap-6 md:grid-cols-2">
          {industries.map((ind) => {
            const names = clients.filter((c) => c.industry === ind.id).map((c) => c.name);
            return (
            <li key={ind.id} id={ind.id} className="flex scroll-mt-28 flex-col rounded-2xl border border-line bg-white p-7 shadow-[0_8px_24px_rgba(15,36,71,0.06)]">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icons[ind.id]}
                  </svg>
                </span>
                <h2 className="text-xl font-bold text-brand-dark">{ind.name}</h2>
              </div>
              <p className="mt-4 font-body leading-relaxed text-muted">{ind.text}</p>
              {ind.capability && <p className="mt-4 rounded-lg bg-brand-50 px-4 py-3 font-body text-sm font-medium text-brand-dark">{ind.capability}</p>}
              {names.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Clients include</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {names.map((c) => (
                    <li key={c} className="rounded-full border border-line px-3 py-1 font-body text-sm text-ink">{c}</li>
                  ))}
                </ul>
              </div>
              )}
            </li>
            );
          })}
        </ul>
        <Link href="/services" className="mt-10 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
          See our services <ArrowRight size={14} />
        </Link>
      </section>
      <CtaBand />
    </>
  );
}
