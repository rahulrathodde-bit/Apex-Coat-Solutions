import { interiorExteriorPhotos, residentialCommercialPhotos, textureDesignerPhotos, waterproofingPhotos, surfacePreparationPhotos, woodPolishingPhotos, industrialCoatingPhotos } from "./servicePhotos";

export const projectCategories = [
  "Interior Painting",
  "Exterior Painting",
  "Residential Projects",
  "Commercial Projects",
  "Texture Painting",
  "Waterproofing",
  "Wood Polishing",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  categories: ProjectCategory[];
  /** true = stock/illustrative image. Set to false only for real Apex Coat Solutions project photos. */
  illustrative: boolean;
};

/**
 * Gallery images. These are ILLUSTRATIVE stock visuals, not completed Apex Coat Solutions projects.
 * To add real work: put photos in /public/images/projects/ and add entries with illustrative: false,
 * e.g. { src: "/images/projects/villa-exterior.jpg", title: "Villa exterior repaint", ... }.
 */
const serviceItems: GalleryItem[] = [...interiorExteriorPhotos, ...residentialCommercialPhotos, ...textureDesignerPhotos, ...waterproofingPhotos, ...surfacePreparationPhotos, ...woodPolishingPhotos, ...industrialCoatingPhotos]
  .filter((p, i, all) => all.findIndex((q) => q.src === p.src) === i)
  .map((p) => ({
  src: p.src,
  alt: p.alt,
  title: p.title,
  categories: p.categories,
  illustrative: true,
}));

export const gallery: GalleryItem[] = [
  ...serviceItems,
];
