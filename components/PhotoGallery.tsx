"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import SmartImage from "./SmartImage";

export type GalleryPhoto = { src: string; alt: string; group: string; illustrative?: boolean };

/** Filterable photo grid with a full-screen viewer (keyboard and swipe friendly). */
export default function PhotoGallery({ photos, groups }: { photos: GalleryPhoto[]; groups: string[] }) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const items = useMemo(() => (filter === "All" ? photos : photos.filter((p) => p.group === filter)), [filter, photos]);
  const step = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [isOpen, step]);

  const current = open !== null ? items[open] : null;
  const nav = "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold hover:text-navy";

  return (
    <>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2">
        {["All", ...groups].map((g) => {
          const count = g === "All" ? photos.length : photos.filter((p) => p.group === g).length;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setFilter(g)}
              aria-pressed={filter === g}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                filter === g ? "border-navy bg-navy text-gold shadow-md" : "border-navy/15 text-navy/75 hover:border-gold hover:text-navy"
              }`}
            >
              {g} <span className="ml-1 opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.src + filter} className="animate-fade-up" style={{ animationDelay: `${(i % 8) * 50}ms` }}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-navy shadow-[0_20px_40px_-25px_rgba(35,53,64,0.5)]"
              aria-label={`View larger: ${p.alt}`}
            >
              <SmartImage src={p.src} alt={p.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              {p.illustrative !== false && <span className="badge-illustrative">Illustrative</span>}
              <span className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 sm:p-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{p.group}</span>
                <ZoomIn className="h-4 w-4 text-white/80" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm"
            onClick={() => setOpen(null)}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <button ref={closeBtn} type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold hover:text-navy" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${nav} left-2 sm:left-6`} aria-label="Previous photo">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} className={`${nav} right-2 sm:right-6`} aria-label="Next photo">
              <ChevronRight className="h-5 w-5" />
            </button>
            <figure className="flex w-full max-w-3xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
              <div className="relative h-[74vh] w-full">
                <SmartImage key={current.src} src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
                {current.illustrative !== false && <span className="badge-illustrative">Illustrative image</span>}
              </div>
              <figcaption className="mt-4 text-center text-sm text-white/70">
                {current.alt} <span className="text-white/40">&nbsp;|&nbsp; {open! + 1} / {items.length}</span>
              </figcaption>
            </figure>
          </div>,
          document.body
        )}
    </>
  );
}
