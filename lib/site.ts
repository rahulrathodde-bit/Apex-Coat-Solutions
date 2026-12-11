/**
 * Central business configuration.
 * Everything here is verified information supplied by Apex Coat Solutions.
 * Do not add an address, service areas, ratings or certifications unless they are confirmed.
 */
export const site = {
  name: "Apex Coat Solutions",
  tagline: "Excellence in Every Finish.",
  founder: "Mr. Suresh Rathod",
  experienceYears: 25,
  phoneDisplay: "+91 90222 59021",
  phoneE164: "+919022259021",
  email: "apexcoat.in@gmail.com",
  websiteDisplay: "www.apexcoatsolutions.com",
  url: "https://www.apexcoatsolutions.com",
  whatsappNumber: "919022259021",
  whatsappMessage:
    "Hello Apex Coat Solutions, I am interested in your painting services. I would like to discuss my project and get an estimate.",

  /**
   * Logo: the original company logo lives in /public/images (logo-full.jpg = logo as supplied; logo.webp = horizontal header version and logo-stacked.png = footer version, both cut from the same artwork with the background removed).
   * The artwork is used exactly as supplied: never recolour, stretch or redraw it.
   */
  logoSrc: "/images/logo.webp",

  /**
   * Google Maps: paste the "Embed a map" iframe src URL here once the business
   * location is confirmed. While empty, a neutral placeholder panel is shown.
   */
  mapEmbedUrl: "https://maps.google.com/maps?q=Pune%2C%20Maharashtra&z=11&output=embed",
  /** Area shown on the map, and its "Open in Google Maps" link. */
  mapArea: "Pune, Maharashtra",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Pune%2C%20Maharashtra",

  /** Social profiles: add full URLs. Empty entries are hidden automatically. */
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    linkedin: "",
  },
} as const;

export const whatsappLink = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${site.phoneE164}`;

export const mailLink = (subject = "Painting enquiry", body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
] as const;

/** Builds an Unsplash CDN URL. Replace with local files in /public/images when real photos are available. */
export const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
