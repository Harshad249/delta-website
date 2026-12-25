import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/home/CtaBand";
import { ArrowRight } from "@/components/icons";
import { getProducts, mediaUrl } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Products: Gauges & Fixtures",
  description: "Relation gauges, thread gauges, plain plug gauges, milling, holding, CSK and welding fixtures designed and made by DMQS, Pune.",
};

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Gauges and fixtures, made in-house"
        intro="Designed and manufactured to your requirements on our own machines, and checked in our inspection lab."
        crumbs={[{ label: "Products" }]}
      />
      <section className="mx-auto max-w-[1280px] px-6 py-16 lg:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(15,36,71,0.08)]">
              <div className="relative aspect-[4/3] bg-white">
                <Photo src={mediaUrl(p.image)} alt={p.name} label={p.name} fit="contain" sizes="(min-width:1024px) 400px, 50vw" />
              </div>
              <div className="border-t border-line px-6 py-5">
                <h2 className="text-lg font-semibold text-brand-dark">{p.name}</h2>
                {p.note && <p className="mt-1 font-body text-sm text-muted">{p.note}</p>}
              </div>
            </li>
          ))}
        </ul>
        <Link href="/services/gauge-manufacturing" className="mt-10 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
          About our gauge manufacturing service <ArrowRight size={14} />
        </Link>
      </section>
      <CtaBand title="Need a custom gauge or fixture?" text="Share your drawing or requirement and we’ll design and manufacture it." enquiryHref="/enquiry?service=gauge-manufacturing" />
    </>
  );
}
