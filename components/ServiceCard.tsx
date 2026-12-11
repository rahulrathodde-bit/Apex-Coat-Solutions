"use client";

import { ArrowRight, Check, Images } from "lucide-react";
import SmartImage from "./SmartImage";
import ServiceSlideshow from "./ServiceSlideshow";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./BrandIcons";
import type { Service } from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { requestEstimate } from "@/lib/events";

export default function ServiceCard({ service, index, featured }: { service: Service; index: number; featured?: boolean }) {
  const Icon = service.icon;
  const waMessage = `Hello Apex Coat Solutions, I am interested in your ${service.title} service. I would like to discuss my project and get an estimate.`;

  return (
    <Reveal
      as="article"
      delay={(index % 3) * 90}
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-30px_rgba(35,53,64,0.35)] ring-1 ring-navy/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_35px_70px_-30px_rgba(35,53,64,0.5)] hover:ring-gold/40 ${
        featured ? "lg:col-start-2" : ""
      }`}
    >
      <div className="relative">
      <div className="relative aspect-[16/10] overflow-hidden bg-navy">
        {service.gallery?.length ? (
          <ServiceSlideshow photos={service.gallery} label={service.title} href={service.href} />
        ) : (
          <>
            <SmartImage
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
          </>
        )}
        <span className="pointer-events-none absolute right-5 top-5 z-10 font-serif text-sm text-white/80">0{index + 1}</span>
      </div>
        <span className="absolute bottom-0 left-6 z-10 flex h-14 w-14 translate-y-1/2 items-center justify-center rounded-2xl bg-navy text-gold shadow-lg ring-4 ring-white transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
          <Icon className="h-6 w-6" aria-hidden />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-10 sm:p-7 sm:pt-11">
        <h3 className="heading text-xl text-navy sm:text-[1.35rem]">
          {service.href ? (
            <a href={service.href} className="transition hover:text-gold-dark">{service.title}</a>
          ) : (
            service.title
          )}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{service.description}</p>
        <ul className="mt-5 space-y-2">
          {service.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm text-ink/80">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        {service.href && (
          <a href={service.href} className="mt-4 inline-flex items-center gap-2 self-start py-1.5 text-sm font-semibold text-gold-dark underline-offset-4 hover:underline">
            <Images className="h-4 w-4" aria-hidden /> View all {service.gallery?.length ?? ""} photos
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        )}
        <div className="mt-auto flex items-center gap-3 pt-7">
          <a href="#contact" onClick={() => requestEstimate(service.title)} className="btn-navy flex-1 !min-h-11 !px-5">
            Get an Estimate <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 text-[#1da851] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
            aria-label={`Enquire about ${service.title} on WhatsApp`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
