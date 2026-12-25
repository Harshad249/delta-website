import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { CapabilityTable, EquipmentCard } from "@/components/EquipmentCard";
import { CtaBand } from "@/components/home/CtaBand";
import { capabilities, manufacturingMachines, offlineProgramming, otherInstruments } from "@/content/equipment";
import { getEquipment } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Equipment",
  description:
    "Hexagon CROMA CMM, BIGZERO vision measuring system, GOM ATOS Core 200 3D scanner, Leica AT402 laser tracker and portable CMM arm at DMQS, Pune, with specifications.",
};

export default async function EquipmentPage() {
  const equipment = await getEquipment();
  return (
    <>
      <PageHero
        eyebrow="Our lab"
        title="Measuring equipment and capabilities"
        intro="High-precision metrology equipment in a controlled laboratory, plus portable systems we bring to your site."
        crumbs={[{ label: "Equipment" }]}
      />

      <section className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
        <nav aria-label="Equipment on this page" className="mb-12 flex flex-wrap gap-2">
          {equipment.map((e) => (
            <a key={e.id} href={`#${e.anchor}`} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-brand-dark transition-colors hover:border-accent hover:text-accent">
              {e.type}
            </a>
          ))}
        </nav>
        <div className="space-y-8">
          {equipment.map((e) => <EquipmentCard key={e.id} item={e} />)}
        </div>
        <div className="mt-8 rounded-2xl border border-line bg-brand-50 p-6">
          <p className="font-semibold text-brand-dark">Also in our lab</p>
          <p className="mt-1 font-body text-muted">{otherInstruments.join(" · ")}</p>
        </div>
      </section>

      <section className="bg-brand-50 py-20">
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading eyebrow="Capabilities" title="What we can measure" />
          <div className="mt-8"><CapabilityTable rows={capabilities} /></div>
          <p className="mt-4 font-body text-sm text-muted">{offlineProgramming}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-20">
        <SectionHeading eyebrow="Manufacturing" title="Gauge and fixture manufacturing facility" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {manufacturingMachines.map((m) => (
            <li key={m.name} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(15,36,71,0.06)]">
              <div className="relative aspect-[4/3]"><Photo src={m.image} alt={m.name} label={m.name} sizes="(min-width:1024px) 400px, 50vw" /></div>
              <p className="px-5 py-4 font-semibold text-brand-dark">{m.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Not sure which machine suits your part?" text="Send us the drawing and we’ll recommend the right inspection method." />
    </>
  );
}
