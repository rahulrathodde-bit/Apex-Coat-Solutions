import { MessageSquareQuote, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./BrandIcons";
import { whatsappLink } from "@/lib/site";

/**
 * PLACEHOLDER testimonials with SAMPLE (imaginary) names. Keep the "Sample" badge until real reviews arrive.
 * Replace each entry with a genuine customer review
 * (with the customer's permission) and set placeholder: false.
 */
const testimonials = [
  { placeholder: true, text: "Your customer's words about the quality of the interior painting will appear here once real reviews are added.", who: "Rohan Deshmukh", role: "Residential client · Pune" },
  { placeholder: true, text: "A genuine review from a commercial client describing their experience with Apex Coat Solutions will be shown here.", who: "Priya Shah", role: "Commercial client · Mumbai" },
  { placeholder: true, text: "Real feedback about waterproofing, texture or polishing work will be added here after customer approval.", who: "Amit Wankhede", role: "Property owner · Nagpur" },
];

const feedbackMessage = "Hello Apex Coat Solutions, I would like to share feedback about the work you completed for me.";

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden bg-royal py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(126,166,188,0.12),transparent_60%)]" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          id="testimonials-title"
          tone="dark"
          eyebrow="Testimonials"
          title={<>What our <span className="text-gold-metal">clients say</span></>}
          intro="Customer reviews will be published here as they are received. The cards below are samples with example names and do not represent real customers."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 100} className="relative flex flex-col rounded-3xl border border-white/10 bg-navy/50 p-7 backdrop-blur sm:p-8">
              {t.placeholder && (
                <span className="absolute right-6 top-6 rounded-full border border-gold/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  Sample review
                </span>
              )}
              <Quote className="h-9 w-9 text-gold" aria-hidden />
              <p className="mt-5 flex-1 text-lg italic leading-relaxed text-white/80">“{t.text}”</p>
              <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-gold" aria-hidden>
                  <MessageSquareQuote className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-medium text-white/90">{t.who}</p>
                  <p className="text-xs text-white/55">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 text-center">
          <p className="text-white/70">Have we worked on your property? We would love to hear from you.</p>
          <a href={whatsappLink(feedbackMessage)} target="_blank" rel="noopener noreferrer" className="btn-outline-light mt-5">
            <WhatsAppIcon className="h-4 w-4" /> Share Your Feedback
          </a>
        </Reveal>
      </div>
    </section>
  );
}
