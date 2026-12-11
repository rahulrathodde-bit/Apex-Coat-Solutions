import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Info, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Contact from "@/components/Contact";
import PhotoGallery, { type GalleryPhoto } from "@/components/PhotoGallery";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { services } from "@/lib/services";
import { site, telLink, whatsappLink } from "@/lib/site";

/** One page per service that has a photo set (see `href` and `gallery` in lib/services.ts). */
const pageServices = services.filter((s) => s.href && s.gallery?.length);

export const dynamicParams = false;

export function generateStaticParams() {
  return pageServices.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = pageServices.find((x) => x.slug === slug);
  if (!s) return {};
  const description = `${s.description} Apex Coat Solutions, led by founder Mr. Suresh Rathod with 25 years of painting experience.`;
  return {
    title: `${s.title} Services`,
    description,
    alternates: { canonical: s.href },
    openGraph: {
      title: `${s.title} | Apex Coat Solutions`,
      description,
      url: `${site.url}${s.href}`,
      images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = pageServices.find((s) => s.slug === slug);
  if (!service) notFound();

  const [first, ...rest] = service.title.split(" ");
  const photos: GalleryPhoto[] = service.gallery!.map((p) => ({ src: p.src, alt: p.alt, group: p.group, illustrative: true }));
  const waMessage = `Hello Apex Coat Solutions, I am interested in your ${service.title} service. I would like to discuss my project and get an estimate.`;
  const lastWord = rest.pop();

  return (
    <>
      <Header home={false} />
      <main id="main">
        <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pt-36 lg:pb-20 lg:pt-44">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-royal/70 blur-3xl" aria-hidden />
          <div className="container-x relative">
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><a href="/" className="hover:text-gold">Home</a></li>
                <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
                <li><a href="/#services" className="hover:text-gold">Services</a></li>
                <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
                <li aria-current="page" className="text-gold">{service.title}</li>
              </ol>
            </nav>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="eyebrow">Our Services</p>
                <h1 className="heading mt-4 text-4xl sm:text-5xl lg:text-6xl">
                  {[first, ...rest].join(" ")} <span className="text-gold-metal">{lastWord}</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                  {service.description} {service.pageIntro}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#contact" className="btn-gold px-8">
                    Get a Free Estimate <ArrowRight className="h-4 w-4" aria-hidden />
                  </a>
                  <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] px-8 text-white hover:bg-[#1fb757]">
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp Enquiry
                  </a>
                  <a href={telLink} className="btn-outline-light hidden px-8 sm:inline-flex">
                    <Phone className="h-4 w-4" aria-hidden /> Call Now
                  </a>
                </div>
              </div>
              <ul className="grid gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                {service.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-white/85">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="photos-title" className="bg-mist py-16 lg:py-24">
          <div className="container-x">
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="photos-title" className="heading text-3xl text-navy sm:text-4xl">{service.short} inspiration</h2>
              <p className="mt-4 text-ink/70">Browse colour and finish ideas for your property. Tap any photo to view it full screen.</p>
            </div>
            <div className="mx-auto mb-10 mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-gold/30 bg-gold/5 px-5 py-4 text-sm text-ink/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
              <p>These photographs are <strong className="font-semibold text-navy">illustrative visuals</strong> for inspiration, not completed Apex Coat Solutions projects.</p>
            </div>
            <PhotoGallery photos={photos} groups={service.groups ?? []} />
          </div>
        </section>

        <Contact defaultService={service.title} />
      </main>
      <Footer home={false} />
      <FloatingActions />
    </>
  );
}
