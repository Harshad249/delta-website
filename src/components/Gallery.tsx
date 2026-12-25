"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CloseIcon } from "./icons";

type Photo = { src: string; alt: string };

/** Photo grid with a keyboard-accessible lightbox (native <dialog>). */
export function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpen(null);
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = open !== null ? photos[open] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-brand-deep/90"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="relative flex h-[85vh] w-[92vw] max-w-[1100px] items-center justify-center">
            <Image src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
            <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25">
              <CloseIcon size={22} />
            </button>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-accent">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-accent">
              <ChevronRight size={22} />
            </button>
            <p className="absolute bottom-2 rounded-full bg-black/50 px-4 py-1.5 text-sm text-white">
              {open! + 1} / {photos.length}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
