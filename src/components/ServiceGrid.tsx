import Link from "next/link";
import { getServices, mediaAlt, mediaUrl } from "@/lib/cms";
import { Photo } from "./Photo";
import { ArrowRight } from "./icons";

export async function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = (await getServices()).filter((s) => s.slug !== exclude);
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <li key={s.id}>
          <Link
            href={`/services/${s.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(15,36,71,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(15,36,71,0.16)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Photo src={mediaUrl(s.image)} alt={mediaAlt(s.image, s.shortTitle)} label={s.shortTitle} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col gap-2 px-6 py-5">
              <h3 className="text-lg font-semibold text-brand-dark">{s.shortTitle}</h3>
              <p className="font-body text-[15px] leading-relaxed text-muted">{s.tagline}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent">
                Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
