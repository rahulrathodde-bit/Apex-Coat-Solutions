import Image from "next/image";
import { BadgeCheck, Gem, HeartHandshake, Paintbrush, Quote } from "lucide-react";
import Reveal from "./Reveal";
import founder from "@/public/images/founder-suresh-rathod.jpg";

const pillars = [
  { icon: Paintbrush, title: "25 Years of Experience", text: "A quarter century of hands-on painting knowledge behind every project." },
  { icon: BadgeCheck, title: "Professional Workmanship", text: "Careful preparation, clean application and a neat, finished site." },
  { icon: Gem, title: "Quality-Focused Approach", text: "Quality materials and finishes chosen to look beautiful and last." },
  { icon: HeartHandshake, title: "Customer Satisfaction", text: "Clear communication and lasting relationships with every client." },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Founder portrait */}
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border border-gold/50 sm:-left-6 sm:-top-6" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy shadow-[0_40px_80px_-30px_rgba(35,53,64,0.55)]">
            <Image
              src={founder}
              alt="Mr. Suresh Rathod, founder of Apex Coat Solutions"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-[50%_18%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/80 to-transparent p-6 pt-20 sm:p-8 sm:pt-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">Founder</p>
              <p className="mt-1 font-serif text-2xl text-white sm:text-3xl">Mr. Suresh Rathod</p>
            </div>
          </div>
        </Reveal>

        {/* Story */}
        <div>
          <Reveal>
            <p className="eyebrow">About Us</p>
            <h2 id="about-title" className="heading mt-4 text-3xl text-navy sm:text-4xl lg:text-[2.75rem]">
              Every space deserves an <em className="text-gold-dark">exceptional finish.</em>
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-6 space-y-4 text-base leading-relaxed text-ink/75 sm:text-[17px]">
            <p>
              At Apex Coat Solutions, we believe every space deserves an exceptional finish. Founded by{" "}
              <strong className="font-semibold text-navy">Mr. Suresh Rathod</strong>, our company brings 25 years of
              professional painting experience, craftsmanship and dedication to every project.
            </p>
            <p>
              From residential interiors to large commercial spaces and industrial protective coatings, we focus on
              delivering quality workmanship, attention to detail and lasting results.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <blockquote className="relative mt-8 rounded-2xl border-l-4 border-gold bg-mist p-6 pl-7">
              <Quote className="absolute right-5 top-5 h-8 w-8 text-gold/25" aria-hidden />
              <p className="text-lg italic leading-relaxed text-navy sm:text-xl">
                Our goal is simple: to transform spaces and build lasting customer relationships through professional
                service and excellence in every finish.
              </p>
              <footer className="mt-3 text-sm font-medium text-ink/60">Mr. Suresh Rathod, Founder</footer>
            </blockquote>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={220 + i * 70} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <p.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold text-navy">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
