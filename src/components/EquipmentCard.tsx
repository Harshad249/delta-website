import type { Equipment } from "@/payload-types";
import { mediaUrl } from "@/lib/media";
import { Photo } from "./Photo";

export function EquipmentCard({ item, compact }: { item: Equipment; compact?: boolean }) {
  return (
    <article id={compact ? undefined : item.anchor} className="scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(15,36,71,0.06)]">
      <div className={compact ? "grid sm:grid-cols-[200px_1fr]" : "grid md:grid-cols-[320px_1fr]"}>
        <div className="relative aspect-[4/3] bg-brand-50 sm:aspect-auto sm:min-h-[200px]">
          <Photo src={mediaUrl(item.image)} alt={`${item.make} ${item.name}`} label={item.name} sizes="320px" />
        </div>
        <div className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{item.type}</p>
          <h3 className="mt-1 text-lg font-bold text-brand-dark">
            {item.make} {item.name}
          </h3>
          {!compact && <p className="mt-2 font-body text-[15px] leading-relaxed text-muted">{item.summary}</p>}
          <dl className={`mt-4 grid gap-x-6 gap-y-2.5 font-body text-sm ${compact ? "" : "sm:grid-cols-2"}`}>
            {(compact ? (item.specs ?? []).slice(0, 3) : (item.specs ?? [])).map((s) => (
              <div key={s.id ?? s.label}>
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="font-medium text-ink">{s.value}</dd>
              </div>
            ))}
            {item.software && (
              <div>
                <dt className="text-xs text-muted">Software</dt>
                <dd className="font-medium text-ink">{item.software}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </article>
  );
}

export function CapabilityTable({ rows }: { rows: { part: string; tolerance: string; size: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[520px] border-collapse text-left font-body text-[15px]">
        <caption className="sr-only">Measurement capabilities by part type</caption>
        <thead className="bg-brand-dark font-sans text-sm text-white">
          <tr>
            <th scope="col" className="px-5 py-3.5 font-semibold">Part type</th>
            <th scope="col" className="px-5 py-3.5 font-semibold">Min. tolerance</th>
            <th scope="col" className="px-5 py-3.5 font-semibold">Measured size</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.part} className={i % 2 ? "bg-brand-50/60" : "bg-white"}>
              <th scope="row" className="px-5 py-3.5 font-semibold text-brand-dark">{r.part}</th>
              <td className="px-5 py-3.5 text-ink">{r.tolerance}</td>
              <td className="px-5 py-3.5 text-ink">{r.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
