"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { company as defaults, heroSlides } from "@/content/site";
import { Photo } from "../Photo";
import { ChevronLeft, ChevronRight, PhoneIcon } from "../icons";

const INTERVAL = 6000;

type HeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  phone: { display: string; tel: string };
};

export function HeroSlider({ eyebrow, title, text, phone }: HeroProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  // Autoplay, unless the visitor prefers reduced motion or is hovering/focusing the slider
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    const stop = () => mq.matches && window.clearInterval(id);
    mq.addEventListener("change", stop);
    return () => {
      window.clearInterval(id);
      mq.removeEventListener("change", stop);
    };
  }, [paused, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative h-[680px] overflow-hidden bg-brand-deep sm:h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.imageLabel}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <div className={`absolute inset-0 ${i === index ? "animate-kenburns" : ""}`}>
            <Photo src={s.image} alt={s.alt} label={s.imageLabel} tone="dark" priority={i === 0} />
          </div>
        </div>
      ))}

      {/* Blue wash on the left for legible text, burgundy hint at the bottom edge */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-dark/75 to-brand-dark/10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-accent" />

      <div className="relative mx-auto flex h-full max-w-[1280px] items-center px-6 pb-24 sm:pb-16">
        <div className="max-w-[640px] text-white">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm sm:text-xs">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#e7b8c8]" />
            {defaults.certification} certified · Since {defaults.founded}
          </p>
          <p className="mb-2 text-lg font-medium text-[#e7b8c8]">{eyebrow}</p>
          <h1 className="mb-5 text-[34px] font-bold uppercase leading-[1.08] sm:text-[52px]">{title}</h1>
          <p className="mb-8 max-w-[520px] font-body text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/enquiry"
              className="rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-[0_8px_20px_rgba(123,30,58,0.45)] transition-colors hover:bg-accent-dark"
            >
              Request a Quote
            </Link>
            <a
              href={`tel:${phone.tel}`}
              className="flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-brand-dark"
            >
              <PhoneIcon /> Call {phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[68px] left-6 flex items-center gap-3 sm:left-auto sm:right-[max(24px,calc((100vw-1280px)/2+24px))]">
        <div className="mr-2 flex gap-1.5">
          {heroSlides.map((s, i) => (
            <button
              key={s.imageLabel}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              className="flex h-11 w-8 items-center"
            >
              <span className={`block h-1 w-8 rounded-full transition-colors ${i === index ? "bg-white" : "bg-white/35"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/40 sm:flex text-white transition-colors hover:border-accent hover:bg-accent"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/40 sm:flex text-white transition-colors hover:border-accent hover:bg-accent"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
