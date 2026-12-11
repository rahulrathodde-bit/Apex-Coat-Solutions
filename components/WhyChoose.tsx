import { Award, Building2, ClipboardCheck, Eye, Gem, HeartHandshake, PaintRoller } from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  { icon: PaintRoller, title: "Professional Painting Expertise", text: "Skilled application techniques for every surface, finish and type of property." },
  { icon: Gem, title: "Quality Materials and Finishes", text: "Premium paints and coating systems selected for beauty and durability." },
  { icon: Eye, title: "Attention to Every Detail", text: "Clean edges, even coats and thorough preparation you can see and feel." },
  { icon: Building2, title: "Residential, Commercial & Industrial", text: "One trusted partner for homes, workplaces, hospitality and industrial sites." },
  { icon: HeartHandshake, title: "Customer-Focused Service", text: "We listen first, advise honestly and keep you informed at every stage." },
  { icon: ClipboardCheck, title: "Reliable Project Execution", text: "Planned, organised work that respects your property, time and budget." },
];

export default function WhyChoose() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-royal/60 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" aria-hidden />

      <div className="container-x relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Why Choose Us</p>
          <h2 id="why-title" className="heading mt-4 text-3xl sm:text-4xl lg:text-[2.75rem]">
            Why choose <span className="text-gold-metal">Apex Coat Solutions?</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            Painting is more than colour on a wall. It is preparation, technique and pride in the finished result,
            built over 25 years of professional work.
          </p>

          <div className="mt-10 flex items-center gap-6 rounded-3xl border border-gold/25 bg-white/[0.03] p-6 sm:p-7">
            <Award className="h-12 w-12 shrink-0 text-gold" strokeWidth={1.4} aria-hidden />
            <div>
              <p className="font-serif text-5xl font-semibold leading-none text-gold-metal">25</p>
              <h3 className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-white">Years of Industry Experience</h3>
            </div>
          </div>
          <a href="#contact" className="btn-gold mt-8">Discuss Your Project</a>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={(i % 2) * 90}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.06]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-gold-light to-gold-dark text-navy transition-transform duration-500 group-hover:scale-110">
                <r.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-xl text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
