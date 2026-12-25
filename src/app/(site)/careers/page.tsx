import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CareerForm } from "@/components/forms/CareerForm";
import { careers } from "@/content/pages";
import { company } from "@/content/site";
import { getCompany } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Careers",
  description: "Work with DMQS in Pune. Apply for quality inspection, metrology and engineering roles.",
};

export default async function CareersPage() {
  const { email } = await getCompany();
  return (
    <>
      <PageHero eyebrow="Careers" title="Build your career in metrology and quality" intro={careers.intro} crumbs={[{ label: "Career" }]} />
      <section className="mx-auto grid max-w-[1280px] gap-10 px-6 py-16 lg:grid-cols-[1fr_360px] lg:py-20">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_8px_24px_rgba(15,36,71,0.06)] sm:p-10">
          <h2 className="text-2xl font-bold text-brand-dark">Apply now</h2>
          <p className="mb-8 mt-2 font-body text-muted">Fields marked * are required.</p>
          <CareerForm />
        </div>
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl bg-brand-dark p-7 text-white">
            <h2 className="text-lg font-bold">Why DMQS?</h2>
            <ul className="mt-4 space-y-3 font-body text-[15px] text-white/85">
              <li>Work on parts for aerospace, automotive, defence and medical clients</li>
              <li>Hands-on experience with CMM, vision, 3D scanning and laser tracker systems</li>
              <li>An {company.certification} certified company, established in {company.founded}</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line p-6 font-body text-sm text-muted">
            Prefer email? Send your CV to{" "}
            <a href={`mailto:${email}`} className="font-semibold text-accent hover:underline">{email}</a>.
          </div>
        </aside>
      </section>
    </>
  );
}
