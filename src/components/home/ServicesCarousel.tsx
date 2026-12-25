"use client";

import Link from "next/link";
import { useRef } from "react";
export type ServiceCardData = { title: string; href: string; image?: string; alt: string };
import { Photo } from "../Photo";
import { SectionHeading } from "../SectionHeading";
import { ArrowLeft, ArrowRight } from "../icons";

export function ServicesCarousel({ cards }: { cards: ServiceCardData[] }) {
  const track = useRef<HTMLUListElement>(null);

  function scroll(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior });
    else el.scrollBy({ left: dir * el.clientWidth, behavior });
  }

  const arrow =
    "flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-dark text-brand-dark transition-colors hover:border-accent hover:bg-accent hover:text-white";

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-20" aria-labelledby="services-heading">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="What we do" title="Our Services" id="services-heading" />
        <div className="flex gap-3">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous services" className={arrow}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next services" className={arrow}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <ul ref={track} className="no-scrollbar -mx-3 flex snap-x snap-mandatory overflow-x-auto pb-8 pt-1">
        {cards.map((s) => (
          <li key={s.title} className="w-full shrink-0 snap-start px-3 sm:w-1/2 lg:w-1/3">
            <Link
              href={s.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(15,36,71,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(15,36,71,0.16)]"
            >
              <div className="relative aspect-[375/245] overflow-hidden">
                <Photo
                  src={s.image}
                  alt={s.alt}
                  label={s.title}
                  sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
              </div>
              <div className="flex flex-1 flex-col gap-3 px-6 py-5">
                <h3 className="text-lg font-semibold leading-snug text-brand-dark">{s.title}</h3>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Read more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
