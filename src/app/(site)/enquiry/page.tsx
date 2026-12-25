import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ContactCard } from "@/components/ContactCard";
import { Enquiry } from "@/components/forms/Enquiry";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a quote for CMM inspection, third party inspection, calibration or gauge manufacturing. Upload your drawing and we’ll reply with a quote.",
};

async function FormWithService({ searchParams }: { searchParams: PageProps<"/enquiry">["searchParams"] }) {
  const { service } = await searchParams;
  const slug = Array.isArray(service) ? service[0] : service;
  return <Enquiry serviceSlug={slug} />;
}

export default function EnquiryPage(props: PageProps<"/enquiry">) {
  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Tell us what you need inspected, calibrated or made"
        intro="Attach your drawing if you have one. The more detail you give (material, quantity, tolerances, location), the faster we can quote."
        crumbs={[{ label: "Request a Quote" }]}
      />
      <section className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 lg:grid-cols-[1fr_380px] lg:py-20">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(15,36,71,0.06)] sm:p-10">
          <Suspense fallback={<Enquiry />}>
            <FormWithService searchParams={props.searchParams} />
          </Suspense>
        </div>
        <ContactCard />
      </section>
    </>
  );
}
