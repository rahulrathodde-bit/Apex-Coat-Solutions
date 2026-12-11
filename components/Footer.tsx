import Image from "next/image";
import { Mail, Phone, Globe } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from "./BrandIcons";
import { mailLink, navLinks, site, telLink, whatsappLink } from "@/lib/site";
import { services } from "@/lib/services";

const socialIcons = { facebook: FacebookIcon, instagram: InstagramIcon, youtube: YouTubeIcon, linkedin: LinkedInIcon } as const;

export default function Footer({ home = true }: { home?: boolean }) {
  const hrefFor = (h: string) => (home ? h : `/${h}`);
  const socials = (Object.entries(site.social) as [keyof typeof socialIcons, string][]).filter(([, url]) => url);

  return (
    <footer className="bg-navy-deep text-white/70" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Footer</h2>
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr] lg:py-20">
        <div>
          <a href={home ? "#home" : "/"} aria-label={`${site.name}, back to top`} className="inline-block">
            <span className="inline-block rounded-2xl bg-cream px-5 py-4 ring-1 ring-white/10">
              <Image src="/images/logo-stacked.png" alt="Apex Coat Solutions logo" width={990} height={541} sizes="224px" className="h-auto w-48 max-w-full sm:w-52" />
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Founded by {site.founder}, Apex Coat Solutions brings 25 years of professional painting experience to
            residential, commercial and industrial painting, waterproofing and protective coatings.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-[#25D366] hover:text-white">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            {socials.map(([key, url]) => {
              const Icon = socialIcons[key];
              return (
                <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Apex Coat Solutions on ${key}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-gold hover:text-navy">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}><a href={hrefFor(l.href)} className="inline-block py-1 transition hover:text-gold">{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Our Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}><a href={s.href ?? hrefFor("#services")} className="inline-block py-1 transition hover:text-gold">{s.title}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="text-white">{site.founder}<span className="block text-xs text-white/50">Founder</span></li>
            <li><a href={telLink} className="flex items-center gap-3 py-1 transition hover:text-gold"><Phone className="h-4 w-4 text-gold" aria-hidden />{site.phoneDisplay}</a></li>
            <li><a href={mailLink()} className="flex items-center gap-3 break-all py-1 transition hover:text-gold"><Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />{site.email}</a></li>
            <li><a href={site.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-1 transition hover:text-gold"><Globe className="h-4 w-4 text-gold" aria-hidden />{site.websiteDisplay}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 pb-24 text-center text-xs text-white/50 sm:flex-row sm:pb-6 sm:text-left">
          <p>© 2026 Apex Coat Solutions. All Rights Reserved.</p>
          <p className="italic text-gold/80">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
