import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

const title = "Apex Coat Solutions | Professional Painting Contractors with 25 Years of Experience";
const description =
  "Apex Coat Solutions offers professional interior and exterior painting, residential and commercial painting, texture painting, waterproofing, wood polishing and industrial coatings, led by founder Mr. Suresh Rathod with 25 years of painting experience.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Apex Coat Solutions" },
  description,
  keywords: [
    "Painting Contractors",
    "Professional Painting Services",
    "Interior Painting",
    "Exterior Painting",
    "Residential Painting",
    "Commercial Painting",
    "Industrial Coatings",
    "Waterproofing Services",
    "Wall Texture Painting",
    "Wood Polishing",
    "Apex Coat Solutions",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Apex Coat Solutions logo: Excellence in Every Finish" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og-image.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true },
};

export const viewport: Viewport = {
  themeColor: "#233540",
  width: "device-width",
  initialScale: 1,
};

/** LocalBusiness structured data: verified business information only (no address, ratings or areas). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HousePainter",
  "@id": `${site.url}/#business`,
  name: site.name,
  slogan: site.tagline,
  description,
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  logo: `${site.url}/images/logo-full.jpg`,
  image: `${site.url}/images/og-image.jpg`,
  founder: { "@type": "Person", name: "Suresh Rathod" },
  knowsAbout: services.map((s) => s.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Painting and Coating Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JavaScript runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <div id="top" />
        {children}
      </body>
    </html>
  );
}
