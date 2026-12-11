"use client";

import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";
import { services } from "@/lib/services";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-mist py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow="Our Services"
          title={<>Complete painting &amp; coating <em className="text-gold-dark">solutions</em></>}
          intro="From the first coat of putty to the final polished finish, every service is delivered with the care and expertise that comes from 25 years in the trade."
        />
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} featured={i === services.length - 1} />
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-ink/50">Service photographs are illustrative.</p>
      </div>
    </section>
  );
}
