import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { Faq } from "@/components/Faq";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CapabilityTable, EquipmentCard } from "@/components/EquipmentCard";
import { CtaBand } from "@/components/home/CtaBand";
import { ArrowRight, PhoneIcon } from "@/components/icons";
import { capabilities, manufacturingMachines, offlineProgramming } from "@/content/equipment";
import { getCompany, getService, getServices, mediaAlt, mediaUrl } from "@/lib/cms";
import type { Equipment } from "@/payload-types";

const isMachine = (e: unknown): e is Equipment => typeof e === "object" && e !== null && "name" in e;

// Each service page is fully prerendered per slug, so it doesn't need a shared navigation shell.
export const instant = false;

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  return { title: s.title, description: s.metaDescription ?? undefined };
}

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true" className="mt-0.5 shrink-0 text-accent">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [s, services, company] = await Promise.all([getService(slug), getServices(), getCompany()]);
  if (!s) notFound();

  const enquiryHref = `/enquiry?service=${s.slug}`;
  const usedEquipment = (s.equipment ?? []).filter(isMachine);
  const included = s.included ?? [];
  const hasDetailedIncluded = included.some((i) => i.text);
  const downloadUrl = mediaUrl(s.download?.file);

  return (
    <>
      <PageHero eyebrow="Our services" title={s.title} intro={s.tagline} crumbs={[{ label: "Services", href: "/services" }, { label: s.shortTitle }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={enquiryHref} className="rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-[0_8px_20px_rgba(123,30,58,0.45)] transition-colors hover:bg-accent-dark">
            Enquire about this service
          </Link>
          <a href={`tel:${company.primaryPhone.tel}`} className="flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-brand-dark">
            <PhoneIcon /> {company.primaryPhone.display}
          </a>
        </div>
      </PageHero>

      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 lg:grid-cols-[1fr_340px] lg:py-20">
        <div className="min-w-0 space-y-20">
          {/* Overview */}
          <section aria-labelledby="overview-heading" className="grid items-start gap-10 xl:grid-cols-[1fr_380px]">
            <div>
              <SectionHeading eyebrow="Overview" title="How we help" id="overview-heading" />
              <div className="mt-6 space-y-5 font-body text-base leading-[1.85] text-muted">
                {(s.overview ?? []).map((p) => <p key={p.id}>{p.text}</p>)}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Photo src={mediaUrl(s.image)} alt={mediaAlt(s.image, s.shortTitle)} label={s.shortTitle} sizes="380px" />
            </div>
          </section>

          {/* What's included */}
          <section aria-labelledby="included-heading">
            <SectionHeading eyebrow="What’s included" title={hasDetailedIncluded ? "What we cover" : "Services offered"} id="included-heading" />
            {hasDetailedIncluded ? (
              <ul className="mt-8 grid gap-5 md:grid-cols-2">
                {included.map((i, n) => (
                  <li key={i.id} className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(15,36,71,0.06)]">
                    <span className="text-sm font-bold text-accent">{String(n + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-lg font-semibold text-brand-dark">{i.title}</h3>
                    {i.text && <p className="mt-2 font-body text-[15px] leading-relaxed text-muted">{i.text}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {included.map((i) => (
                  <li key={i.id} className="flex items-start gap-3 rounded-xl border border-line bg-white px-5 py-4 font-body text-[15px] font-medium text-ink">
                    <Check /> {i.title}
                  </li>
                ))}
              </ul>
            )}
            {downloadUrl && (
              <a href={downloadUrl} className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-accent px-6 py-3 font-semibold text-accent transition-colors hover:bg-accent hover:text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                {s.download?.label || "Download"}
              </a>
            )}
          </section>

          {/* Dimensional sub-services with their machines */}
          {(s.methods?.length ?? 0) > 0 && (
            <section aria-labelledby="methods-heading">
              <SectionHeading eyebrow="Equipment used" title="Inspection methods and machines" id="methods-heading" />
              <div className="mt-8 space-y-10">
                {(s.methods ?? []).map((sub) => {
                  const eq = isMachine(sub.machine) ? sub.machine : undefined;
                  return (
                    <div key={sub.id} id={sub.anchor} className="scroll-mt-28">
                      <h3 className="text-xl font-bold text-brand-dark">{sub.title}</h3>
                      <p className="mb-5 mt-2 font-body leading-relaxed text-muted">{sub.text}</p>
                      {eq && <EquipmentCard item={eq} compact />}
                    </div>
                  );
                })}
              </div>
              {s.showCapabilities && (
                <>
                  <h3 className="mb-4 mt-14 text-xl font-bold text-brand-dark">Measurement capabilities</h3>
                  <CapabilityTable rows={capabilities} />
                  <p className="mt-4 font-body text-sm text-muted">{offlineProgramming}</p>
                </>
              )}
            </section>
          )}

          {/* Equipment for other services */}
          {!s.methods?.length && (usedEquipment.length > 0 || s.equipmentNote) && (
            <section aria-labelledby="equipment-heading">
              <SectionHeading eyebrow="Equipment used" title="Tools for the job" id="equipment-heading" />
              {s.equipmentNote && <p className="mt-5 font-body leading-relaxed text-muted">{s.equipmentNote}</p>}
              {s.slug === "gauge-manufacturing" && (
                <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {manufacturingMachines.map((m) => (
                    <li key={m.name} className="overflow-hidden rounded-2xl border border-line bg-white">
                      <div className="relative aspect-[4/3]"><Photo src={m.image} alt={m.name} label={m.name} sizes="300px" /></div>
                      <p className="px-5 py-4 font-semibold text-brand-dark">{m.name}</p>
                    </li>
                  ))}
                </ul>
              )}
              {usedEquipment.length > 0 && (
                <div className="mt-8 space-y-5">
                  {usedEquipment.map((e) => <EquipmentCard key={e.id} item={e} compact />)}
                </div>
              )}
              <Link href="/equipment" className="mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                See all our equipment <ArrowRight size={14} />
              </Link>
            </section>
          )}

          <Faq items={(s.faqs ?? []).map((f) => ({ q: f.q, a: f.a }))} />
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-gradient-to-br from-accent to-accent-dark p-7 text-white">
            <h2 className="text-xl font-bold">Get a quote for {s.shortTitle.toLowerCase()}</h2>
            <p className="mt-2 font-body text-sm text-white/85">Send your drawing and requirements. We’ll reply with a quote.</p>
            <Link href={enquiryHref} className="mt-5 block rounded-full bg-white px-6 py-3 text-center font-semibold text-accent transition-colors hover:bg-accent-50">
              Enquire now
            </Link>
            <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-full border-2 border-white/60 px-6 py-2.5 text-center font-semibold transition-colors hover:bg-white/10">
              WhatsApp us
            </a>
          </div>
          <nav aria-label="Other services" className="mt-6 rounded-2xl border border-line bg-white p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-brand-dark">All services</h2>
            <ul className="space-y-1">
              {services.map((o) => (
                <li key={o.id}>
                  <Link
                    href={`/services/${o.slug}`}
                    aria-current={o.slug === s.slug ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px] transition-colors ${
                      o.slug === s.slug ? "bg-accent-50 font-semibold text-accent" : "text-ink hover:bg-brand-50"
                    }`}
                  >
                    {o.shortTitle} <ArrowRight size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <section className="bg-brand-50 py-20">
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading eyebrow="Explore" title="Other services" />
          <div className="mt-10"><ServiceGrid exclude={s.slug} /></div>
        </div>
      </section>
      <CtaBand enquiryHref={enquiryHref} title={`Need ${s.shortTitle.toLowerCase()}?`} text="Send us your drawing and requirements. Our team will reply with a quote." />
    </>
  );
}
