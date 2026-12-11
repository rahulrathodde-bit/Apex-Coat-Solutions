"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Info, X, ZoomIn } from "lucide-react";
import SmartImage from "./SmartImage";
import SectionHeading from "./SectionHeading";
import { gallery, projectCategories, type ProjectCategory } from "@/lib/projects";

type Filter = "All" | ProjectCategory;

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [limit, setLimit] = useState(12);
  const touchX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const items = useMemo(
    () => (filter === "All" ? gallery : gallery.filter((g) => g.categories.includes(filter))),
    [filter]
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus();
    };
  }, [openIndex === null, close, step]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = openIndex !== null ? items[openIndex] : null;

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-white py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          eyebrow="Our Projects"
          title={<>A showcase of <em className="text-gold-dark">refined finishes</em></>}
          intro="Explore the kind of interiors, exteriors, textures and protective finishes we deliver across residential, commercial and industrial spaces."
        />

        <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-gold/30 bg-gold/5 px-5 py-4 text-sm text-ink/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
          <p>
            The photographs below are <strong className="font-semibold text-navy">illustrative visuals</strong>, not
            completed Apex Coat Solutions projects. Photographs of our own work will be added here soon.
          </p>
        </div>

        <div role="group" aria-label="Filter projects by category" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {(["All", ...projectCategories] as Filter[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => { setFilter(c); setLimit(12); }}
              aria-pressed={filter === c}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                filter === c ? "border-navy bg-navy text-gold shadow-md" : "border-navy/15 text-navy/75 hover:border-gold hover:text-navy"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3" aria-live="polite">
          {items.slice(0, limit).map((item, i) => (
            <li key={item.src + filter} className={`animate-fade-up ${i % 5 === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}`} style={{ animationDelay: `${(i % 6) * 60}ms` }}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="group relative block h-full min-h-44 w-full overflow-hidden rounded-2xl bg-navy text-left sm:min-h-60"
                aria-label={`View larger: ${item.title}${item.illustrative ? " (illustrative image)" : ""}`}
              >
                <SmartImage src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                {item.illustrative && <span className="badge-illustrative">Illustrative</span>}
                <span className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent opacity-90 transition-opacity duration-500 sm:opacity-70 sm:group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{item.categories[0]}</span>
                    <span className="mt-1 block font-serif text-base text-white sm:text-lg">{item.title}</span>
                  </span>
                  <ZoomIn className="hidden h-5 w-5 shrink-0 translate-y-2 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:block" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>
        {items.length > limit && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setLimit(items.length)} className="btn-outline-navy">
              Show all {items.length} photos
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeBtn} type="button" onClick={close} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold hover:text-navy" aria-label="Close gallery">
            <X className="h-5 w-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold hover:text-navy sm:left-6" aria-label="Previous image">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold hover:text-navy sm:right-6" aria-label="Next image">
            <ChevronRight className="h-5 w-5" />
          </button>

          <figure className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-navy">
              <SmartImage key={current.src} src={current.src} alt={current.alt} fill sizes="90vw" className="object-cover" />
              {current.illustrative && <span className="badge-illustrative">Illustrative image</span>}
            </div>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-white">
              <span className="font-serif text-xl">{current.title}</span>
              <span className="text-sm text-white/60">
                {current.categories.join(" · ")} &nbsp;|&nbsp; {openIndex! + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
