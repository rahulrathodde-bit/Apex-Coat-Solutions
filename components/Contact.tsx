import { Globe, Mail, MapPin, Phone, User } from "lucide-react";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./BrandIcons";
import { mailLink, site, telLink, whatsappLink } from "@/lib/site";

const details = [
  { icon: User, label: "Founder", value: site.founder, href: undefined },
  { icon: Phone, label: "Phone", value: site.phoneDisplay, href: telLink },
  { icon: Mail, label: "Email", value: site.email, href: mailLink() },
  { icon: Globe, label: "Website", value: site.websiteDisplay, href: site.url },
];

export default function Contact({ defaultService = "" }: { defaultService?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-mist py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-[34rem] bg-navy" aria-hidden />
      <div className="container-x relative">
        <Reveal className="mx-auto on-dark max-w-3xl text-center">
          <p className="eyebrow justify-center">Contact Us</p>
          <h2 id="contact-title" className="heading mt-4 text-3xl text-white sm:text-4xl lg:text-[2.75rem]">
            Let&apos;s transform <span className="text-gold-metal">your space</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            Tell us about your project and we will arrange a consultation and a free estimate.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-3xl bg-royal p-7 text-white ring-1 ring-white/10 sm:p-9">
              <h3 className="font-serif text-2xl">{site.name}</h3>
              <p className="mt-1 text-sm italic text-gold">{site.tagline}</p>
              <ul className="mt-7 space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold">
                      <d.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">{d.label}</p>
                      {d.href ? (
                        <a href={d.href} {...(d.label === "Website" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-block break-words py-1 font-medium text-white transition hover:text-gold">
                          {d.value}
                        </a>
                      ) : (
                        <p className="font-medium text-white">{d.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a href={telLink} className="btn-gold !px-4">
                  <Phone className="h-4 w-4" aria-hidden /> Call
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] !px-4 text-white hover:bg-[#1fb757]">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
                <a href={mailLink("Painting enquiry", "Hello Apex Coat Solutions,\n\nI am interested in your painting services. I would like to discuss my project and get an estimate.\n\n")} className="btn-outline-light !px-4">
                  <Mail className="h-4 w-4" aria-hidden /> Email
                </a>
              </div>
            </div>

            {/* Google Maps: set site.mapEmbedUrl / mapArea / mapLink in lib/site.ts */}
            {site.mapEmbedUrl ? (
              <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-navy/10">
                <iframe src={site.mapEmbedUrl} title={`${site.mapArea} on Google Maps`} className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <p className="flex items-center gap-2 text-sm font-medium text-navy">
                    <MapPin className="h-4 w-4 text-gold-dark" aria-hidden /> Serving {site.mapArea}
                  </p>
                  <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-sm font-semibold text-royal underline-offset-4 hover:underline">
                    Open in Google Maps
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative flex min-h-56 flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl bg-white p-8 text-center ring-1 ring-navy/10">
                <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#233540_1px,transparent_1px),linear-gradient(90deg,#233540_1px,transparent_1px)] [background-size:28px_28px]" aria-hidden />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold">
                  <MapPin className="h-6 w-6" aria-hidden />
                </span>
                <p className="relative mt-4 font-serif text-lg text-navy">Map location coming soon</p>
                <p className="relative mt-1 max-w-xs text-sm text-ink/60">Please call or WhatsApp us to discuss your project location and arrange a site visit.</p>
              </div>
            )}
          </Reveal>

          <Reveal delay={120}>
            <ContactForm defaultService={defaultService} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
