"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import SmartImage from "./SmartImage";

type Photo = { src: string; alt: string };

/** Auto-advancing, swipeable photo slideshow for a service card. Tapping the photo opens the service page. */
export default function ServiceSlideshow({ photos, label, href }: { photos: Photo[]; label: string; href?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);

  const go = useCallback((dir: 1 | -1) => setI((n) => (n + dir + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(1), 4000);
    return () => clearInterval(t);
  }, [paused, go]);

  const arrow =
    "absolute top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy/60 text-white backdrop-blur transition hover:bg-gold hover:text-navy";

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        swiped.current = false;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) {
          swiped.current = true;
          go(dx < 0 ? 1 : -1);
        }
        touchX.current = null;
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${label} photos`}
    >
      {photos.map((p, n) => (
        <div key={p.src} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`} aria-hidden={n !== i}>
          <SmartImage
            src={p.src}
            alt={p.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            loading={n < 2 ? undefined : "lazy"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />

      {/* Whole photo area opens the service page */}
      {href && (
        <a
          href={href}
          onClick={(e) => swiped.current && e.preventDefault()}
          className="absolute inset-0 z-10"
          aria-label={`Open ${label}: view all ${photos.length} photos`}
        />
      )}

      <button type="button" onClick={() => go(-1)} className={`${arrow} left-3`} aria-label="Previous photo">
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => go(1)} className={`${arrow} right-3`} aria-label="Next photo">
        <ChevronRight className="h-4 w-4" />
      </button>
      <span className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-navy/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur">
        <Images className="h-3.5 w-3.5" aria-hidden /> {i + 1} / {photos.length}
      </span>
    </div>
  );
}
