import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Third party inspection, CMM and dimensional inspection, QMS consultation, NABL calibration, gauge manufacturing and manpower services from DMQS, Pune.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Inspection, calibration and quality services"
        intro="From a single first-article report to on-site inspection teams, we help manufacturers prove their parts meet the drawing."
        crumbs={[{ label: "Services" }]}
      />
      <section className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
        <ServiceGrid />
      </section>
      <CtaBand title="Not sure which service you need?" text="Send us your drawing or describe the part. We’ll suggest the right inspection method." />
    </>
  );
}
