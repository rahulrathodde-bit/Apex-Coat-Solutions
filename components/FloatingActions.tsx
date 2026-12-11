"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { telLink, whatsappLink } from "@/lib/site";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp floating button */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Apex Coat Solutions on WhatsApp"
        className="animate-wa-pulse group fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      >
        <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">
          Chat on WhatsApp
        </span>
      </a>

      {/* Back to top */}
      <a
        href="#top"
        aria-label="Back to top"
        className={`fixed bottom-6 right-[5.5rem] z-40 hidden h-11 w-11 items-center justify-center rounded-full bg-navy text-gold shadow-lg ring-1 ring-gold/30 transition-all duration-300 hover:bg-gold hover:text-navy sm:flex ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp className="h-5 w-5" />
      </a>

      {/* Mobile bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-navy/95 backdrop-blur-md sm:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <a href={telLink} className="flex items-center justify-center gap-2 py-4 text-sm font-semibold text-gold">
          <Phone className="h-4 w-4" aria-hidden /> Call Now
        </a>
        <a href="#contact" className="flex items-center justify-center gap-2 bg-gold py-4 text-sm font-semibold text-navy">
          Free Estimate
        </a>
      </div>
    </>
  );
}
