import { company } from "@/content/site";
import { getClients } from "@/lib/cms";

// Only facts already published by DMQS. Replace or extend with real figures (parts inspected, etc.) when available.
const facts = (clientCount: number) => [
  { value: company.certification, label: "Certified quality system" },
  { value: `Since ${company.founded}`, label: "Inspection & metrology" },
  { value: "AS9102", label: "First Article Inspection" },
  { value: `${clientCount}+`, label: "Industrial clients" },
];

export async function TrustStrip() {
  const items = facts((await getClients()).length);
  return (
    <section aria-label="At a glance" className="relative z-10 mx-auto -mt-12 max-w-[1180px] px-6">
      <ul className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(15,36,71,0.16)] lg:grid-cols-4">
        {items.map((it, i) => (
          <li
            key={it.label}
            className={`flex flex-col gap-1 px-6 py-6 sm:px-8 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <span className="text-xl font-bold text-accent sm:text-2xl">{it.value}</span>
            <span className="text-sm text-muted">{it.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
