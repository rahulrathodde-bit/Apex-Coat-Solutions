import { Calculator, ClipboardCheck, Layers, MessagesSquare, PaintRoller, Search } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const steps = [
  { icon: MessagesSquare, title: "Initial Consultation", text: "We understand your requirements, preferences and timeline." },
  { icon: Search, title: "Site Inspection", text: "We assess surfaces, conditions and any repair or protection needs." },
  { icon: Calculator, title: "Estimate and Planning", text: "A clear estimate and a work plan tailored to your property." },
  { icon: Layers, title: "Surface Preparation", text: "Cleaning, crack filling and putty for a flawless base." },
  { icon: PaintRoller, title: "Professional Application", text: "Expert application of paints, textures and coatings." },
  { icon: ClipboardCheck, title: "Final Inspection and Handover", text: "A detailed quality check before we hand over your space." },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-mist py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="Our Process"
          title={<>How we deliver <em className="text-gold-dark">excellence</em></>}
          intro="A clear, proven process means no surprises, just a beautiful finish, delivered professionally from start to handover."
        />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-6 lg:gap-6">
          {/* connecting line */}
          <span className="absolute bottom-6 left-7 top-6 w-px bg-gradient-to-b from-gold via-gold/40 to-gold/10 lg:inset-x-[8%] lg:bottom-auto lg:left-[8%] lg:top-7 lg:h-px lg:w-auto lg:bg-gradient-to-r" aria-hidden />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-gold shadow-lg ring-[6px] ring-mist">
                <s.icon className="h-6 w-6" aria-hidden />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-navy">
                  {i + 1}
                </span>
              </span>
              <div className="pt-1 lg:mt-6 lg:pt-0">
                <h3 className="font-serif text-lg text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
