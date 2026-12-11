"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site, telLink, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./BrandIcons";

export default function Header({ home = true }: { home?: boolean }) {
  const hrefFor = (h: string) => (home ? h : `/${h}`);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    if (!home) return;
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-cream/95 shadow-[0_10px_40px_-18px_rgba(35,53,64,0.45)] backdrop-blur-md" : "bg-cream/90 backdrop-blur-md"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-[72px]" : "h-20 lg:h-24"}`}>
        <a href={home ? "#home" : "/"} className="flex min-w-0 items-center" aria-label={`${site.name}, back to top`}>
          <Logo priority className={`w-auto transition-all duration-500 ${scrolled ? "h-8 sm:h-10 lg:h-11" : "h-8 sm:h-11 lg:h-[52px]"}`} />
        </a>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={hrefFor(l.href)}
                  aria-current={home && active === l.href ? "true" : undefined}
                  className={`relative px-3 py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold-dark after:transition-transform after:duration-300 hover:text-gold-dark ${
                    home && active === l.href ? "text-gold-dark after:scale-x-100" : "text-navy/80 after:scale-x-0"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={telLink} className="btn-gold hidden !min-h-11 sm:inline-flex" aria-label={`Call now: ${site.phoneDisplay}`}>
            <Phone className="h-4 w-4" aria-hidden />
            <span>Call Now</span>
          </a>
          <a href={telLink} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-dark text-white sm:hidden" aria-label={`Call now: ${site.phoneDisplay}`}>
            <Phone className="h-5 w-5" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-navy/10 bg-cream transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? "max-h-[calc(100dvh-72px)] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="container-x max-h-[calc(100dvh-72px)] overflow-y-auto py-6">
          <ul className="divide-y divide-navy/10">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={hrefFor(l.href)}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between py-4 font-serif text-xl ${home && active === l.href ? "text-gold-dark" : "text-navy"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <a href={telLink} tabIndex={open ? 0 : -1} className="btn-gold w-full">
              <Phone className="h-4 w-4" aria-hidden /> Call {site.phoneDisplay}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="btn w-full bg-[#25D366] text-white">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp Enquiry
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
