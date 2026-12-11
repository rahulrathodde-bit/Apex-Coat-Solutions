import type { LucideIcon } from "lucide-react";
import { Building2, Droplets, Factory, Layers, PaintRoller, Sparkles, Hammer } from "lucide-react";
import { interiorExteriorPhotos, residentialCommercialPhotos, textureDesignerPhotos, waterproofingPhotos, surfacePreparationPhotos, woodPolishingPhotos, industrialCoatingPhotos, type ServicePhoto } from "./servicePhotos";

export { interiorExteriorPhotos, residentialCommercialPhotos, textureDesignerPhotos, waterproofingPhotos, surfacePreparationPhotos, woodPolishingPhotos, industrialCoatingPhotos };

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  /** Optional dedicated page for this service. */
  href?: string;
  /** Optional extra photos shown as a slideshow on the service card. */
  gallery?: ServicePhoto[];
  /** Filter tabs on the service page, e.g. ["Interior", "Exterior"]. */
  groups?: string[];
  /** Extra sentence for the service page intro. */
  pageIntro?: string;
};

export const services: Service[] = [
  {
    slug: "interior-exterior-painting",
    title: "Interior & Exterior Painting",
    short: "Interior & Exterior",
    description:
      "Flawless interior walls and weather-ready exteriors, finished with premium paints and careful workmanship for homes and businesses alike.",
    points: [
      "Professional interior wall painting",
      "Exterior building painting",
      "Premium paint finishes",
      "Residential and commercial projects",
    ],
    icon: PaintRoller,
    image: interiorExteriorPhotos[0].src,
    imageAlt: interiorExteriorPhotos[0].alt,
    gallery: interiorExteriorPhotos,
    groups: ["Interior", "Exterior"],
    href: "/services/interior-exterior-painting/",
    pageIntro: "Every project is guided by 25 years of professional painting experience, from careful surface preparation to the final coat.",
  },
  {
    slug: "residential-commercial-painting",
    title: "Residential & Commercial Painting",
    short: "Residential & Commercial",
    description:
      "From apartments and family homes to offices and hotels, we plan every project around your space, your schedule and the finish you expect.",
    points: [
      "Apartments and houses",
      "Villas and luxury properties",
      "Offices and commercial buildings",
      "Hotels and other commercial spaces",
    ],
    icon: Building2,
    image: residentialCommercialPhotos[0].src,
    imageAlt: residentialCommercialPhotos[0].alt,
    gallery: residentialCommercialPhotos,
    groups: ["Residential", "Commercial"],
    href: "/services/residential-commercial-painting/",
    pageIntro: "Whether it is a family home, a luxury villa, an office or a hotel, we bring 25 years of professional painting experience and a clean, well-organised way of working to every property.",
  },
  {
    slug: "texture-designer-painting",
    title: "Texture & Designer Painting",
    short: "Texture & Designer",
    description:
      "Decorative textures and designer finishes that turn an ordinary wall into the centrepiece of the room.",
    points: [
      "Decorative wall textures",
      "Designer wall finishes",
      "Premium feature walls",
      "Modern decorative painting",
    ],
    icon: Sparkles,
    image: textureDesignerPhotos[0].src,
    imageAlt: textureDesignerPhotos[0].alt,
    gallery: textureDesignerPhotos,
    groups: ["Feature Walls", "Designer Walls", "Textures"],
    href: "/services/texture-designer-painting/",
    pageIntro: "From sculpted relief feature walls to embossed patterns and rich plaster textures, our 25 years of hands-on experience help you choose and apply a finish that suits your space.",
  },
  {
    slug: "waterproofing",
    title: "Waterproofing",
    short: "Waterproofing",
    description:
      "Long-lasting protection against seepage and dampness for terraces, walls and exposed surfaces, so your finish stays beautiful for years.",
    points: [
      "Terrace waterproofing",
      "Wall waterproofing",
      "Leakage protection",
      "Surface protection solutions",
    ],
    icon: Droplets,
    image: waterproofingPhotos[0].src,
    imageAlt: waterproofingPhotos[0].alt,
    gallery: waterproofingPhotos,
    groups: ["Terrace", "Walls"],
    href: "/services/waterproofing/",
    pageIntro: "We prepare surfaces properly, seal joints and corners, and apply coatings in the right sequence, drawing on 25 years of hands-on experience to keep water out for the long term.",
  },
  {
    slug: "wall-putty-surface-preparation",
    title: "Wall Putty & Surface Preparation",
    short: "Putty & Preparation",
    description:
      "A perfect finish starts underneath. We clean, repair and level every surface so the paint goes on smooth and stays that way.",
    points: [
      "Wall putty application",
      "Surface cleaning and preparation",
      "Crack filling",
      "Smooth surface finishing",
    ],
    icon: Layers,
    image: surfacePreparationPhotos[0].src,
    imageAlt: surfacePreparationPhotos[0].alt,
    gallery: surfacePreparationPhotos,
    groups: ["Preparation", "Finished Surfaces"],
    href: "/services/wall-putty-surface-preparation/",
    pageIntro: "Cleaning, crack filling, sealing and putty work are what make a finish last. With 25 years of experience, we never skip the steps you cannot see.",
  },
  {
    slug: "wood-polishing",
    title: "Wood Polishing",
    short: "Wood Polishing",
    description:
      "Rich, durable polish for doors and furniture that brings out the natural grain and protects your woodwork.",
    points: ["Door polishing", "Wooden furniture polishing", "Premium wood finishes"],
    icon: Hammer,
    image: woodPolishingPhotos[0].src,
    imageAlt: woodPolishingPhotos[0].alt,
    gallery: woodPolishingPhotos,
    groups: ["Doors", "Furniture", "Premium Finishes"],
    href: "/services/wood-polishing/",
    pageIntro: "Careful sanding, staining and polishing bring out the natural grain and protect your doors and furniture, backed by 25 years of hands-on experience.",
  },
  {
    slug: "industrial-protective-coatings",
    title: "Industrial Protective Coatings",
    short: "Industrial Coatings",
    description:
      "Tough, durable coating systems for industrial surfaces that need to perform under demanding conditions.",
    points: [
      "Protective surface coatings",
      "Industrial painting solutions",
      "Durable coating applications",
    ],
    icon: Factory,
    image: industrialCoatingPhotos[0].src,
    imageAlt: industrialCoatingPhotos[0].alt,
    gallery: industrialCoatingPhotos,
    groups: ["Steel Structures", "Floor Coatings"],
    href: "/services/industrial-protective-coatings/",
    pageIntro: "From steel structures to factory floors, we prepare surfaces carefully and apply coatings evenly, drawing on 25 years of hands-on experience.",
  },
];
