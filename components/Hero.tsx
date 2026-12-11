import { ArrowRight, Award, ChevronDown } from "lucide-react";
import SmartImage from "./SmartImage";
import { site, unsplash } from "@/lib/site";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy">
      <div className="absolute inset-0 -z-10">
        <SmartImage
          src={unsplash("1600596542815-ffad4c1539a9", 2400)}
          alt="Luxury residential villa with a flawless exterior finish at dusk"
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </div>

      <div className="container-x pb-24 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="max-w-3xl">
          <p className="eyebrow animate-fade-up">{site.tagline}</p>
          <h1 id="hero-title" className="heading animate-fade-up mt-6 text-[2.6rem] text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl">
            Transforming Spaces <span className="block text-gold-metal">with Excellence.</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-white/80 [animation-delay:240ms] sm:text-lg">
            With 25 years of professional painting experience, Apex Coat Solutions delivers exceptional painting,
            waterproofing and surface finishing solutions for residential, commercial and industrial properties.
          </p>
          <div className="animate-fade-up mt-9 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row sm:gap-4">
            <a href="#contact" className="btn-gold px-8">
              Get a Free Estimate <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#services" className="btn-outline-light px-8">
              Explore Our Services
            </a>
          </div>

          <div className="animate-fade-up mt-12 inline-flex items-center gap-4 rounded-2xl border border-gold/30 bg-navy/60 p-4 pr-6 backdrop-blur-md [animation-delay:480ms]">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark text-navy shadow-lg">
              <span className="font-serif text-2xl font-bold leading-none">25</span>
              <span className="text-[9px] font-bold uppercase tracking-widest">Years</span>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                <Award className="h-3.5 w-3.5" aria-hidden /> Founder-led
              </p>
              <p className="mt-1 font-serif text-lg text-white sm:text-xl">25 Years of Painting Excellence</p>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] uppercase tracking-[0.3em] text-white/60 transition hover:text-gold md:flex" aria-label="Scroll to About Us">
        Scroll <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden />
      </a>
      <p className="absolute bottom-3 left-5 text-[10px] text-white/40 sm:left-8">Background photo is illustrative</p>
    </section>
  );
}
