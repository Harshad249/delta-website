type FaqItem = { q: string; a: string };
import { SectionHeading } from "./SectionHeading";

export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section aria-labelledby="faq-heading">
      <SectionHeading eyebrow="FAQs" title={title} id="faq-heading" />
      <div className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {items.map((f) => (
          <details key={f.q} className="group px-6 py-5 open:bg-brand-50/50">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-brand-dark marker:hidden [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 font-body leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
