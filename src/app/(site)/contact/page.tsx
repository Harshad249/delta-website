import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactCard } from "@/components/ContactCard";
import { Enquiry } from "@/components/forms/Enquiry";
import { getCompany } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact DMQS in Bhosari MIDC, Pune. Call +91 88303 54359, email info@deltametrology.in, or send an enquiry with your drawing.",
};

export default async function ContactPage() {
  const company = await getCompany();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your parts"
        intro="Call, email or WhatsApp us, or send an enquiry with your drawing and we’ll get back to you."
        crumbs={[{ label: "Contact Us" }]}
      />
      <section className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 lg:grid-cols-[1fr_380px] lg:py-20">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(15,36,71,0.06)] sm:p-10">
          <h2 className="text-2xl font-bold text-brand-dark">Send us a message</h2>
          <p className="mb-8 mt-2 font-body text-muted">Fields marked * are required.</p>
          <Enquiry />
        </div>
        <div className="flex flex-col gap-6">
          <ContactCard />
          <p className="rounded-2xl bg-brand-50 p-6 font-body text-sm text-muted">GST No. {company.gst}</p>
        </div>
      </section>
      <section aria-label="Map" className="px-6 pb-20">
        <div className="mx-auto max-w-[1280px] overflow-hidden rounded-2xl border border-line">
          <iframe
            src={company.mapEmbed}
            title="Map showing the DMQS office and laboratory in Bhosari MIDC, Pune"
            className="block h-[380px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
