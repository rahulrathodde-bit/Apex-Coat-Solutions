import type { ProjectCategory } from "./projects";

/**
 * Service photo sets (shown on service cards, service pages and the project gallery).
 * All are ILLUSTRATIVE inspiration images until replaced with Apex Coat Solutions project photos.
 */
export type ServicePhoto = {
  src: string;
  alt: string;
  title: string;
  /** Filter tab on the service page */
  group: string;
  /** Project gallery categories */
  categories: ProjectCategory[];
};

const p = (folder: string, file: string, title: string, alt: string, group: string, categories: ProjectCategory[]): ServicePhoto => ({
  src: `/images/${folder}/${file}.jpg`,
  alt,
  title,
  group,
  categories,
});

const ie = (file: string, title: string, alt: string, categories: ProjectCategory[]) =>
  p("interior-exterior", file, title, alt, file.startsWith("exterior") ? "Exterior" : "Interior", categories);

export const interiorExteriorPhotos: ServicePhoto[] = [
  ie("exterior-sage-green-house", "Sage green house exterior", "Sage green two-storey house exterior with white trims and warm gold lighting", ["Exterior Painting", "Residential Projects"]),
  ie("interior-maroon-hallway", "Maroon hallway", "Hallway painted in a rich maroon with white trims and ceiling", ["Interior Painting", "Residential Projects"]),
  ie("exterior-villa-painting", "Villa exterior repaint", "Painters applying a fresh coat to a villa exterior", ["Exterior Painting", "Residential Projects"]),
  ie("interior-green-room", "Deep green interior", "Deep green painted interior wall with warm wood accents", ["Interior Painting"]),
  ie("exterior-aqua-house", "Aqua house exterior", "House exterior painted in soft aqua with white trims", ["Exterior Painting", "Residential Projects"]),
  ie("interior-blue-office", "Light blue workspace", "Home office with calm light blue painted walls", ["Interior Painting", "Commercial Projects"]),
  ie("exterior-yellow-house", "Yellow exterior repaint", "Painter rolling bright yellow paint onto a house exterior", ["Exterior Painting", "Residential Projects"]),
  ie("interior-plum-bedroom", "Plum bedroom feature wall", "Bedroom with a plum feature wall behind the bed", ["Interior Painting", "Residential Projects"]),
  ie("exterior-turquoise-wall", "Turquoise exterior wall", "Painter applying turquoise paint to an exterior wall", ["Exterior Painting"]),
  ie("interior-yellow-green-living", "Yellow and green living room", "Living room with yellow and green painted walls", ["Interior Painting", "Residential Projects"]),
  ie("interior-wall-painting", "Slate blue interior wall", "Painter rolling a slate blue colour onto an interior wall", ["Interior Painting"]),
  ie("interior-painting-tools", "Interior repaint preparation", "Paint cans, rollers, brushes and colour swatches ready for an interior repaint", ["Interior Painting"]),
];

const rc = (file: string, title: string, alt: string, categories: ProjectCategory[]) =>
  p("residential-commercial", file, title, alt, file.startsWith("commercial") ? "Commercial" : "Residential", categories);

export const residentialCommercialPhotos: ServicePhoto[] = [
  rc("residential-navy-white-villa", "Navy and white villa", "Modern villa exterior in navy blue and white with wooden accents", ["Residential Projects", "Exterior Painting"]),
  rc("commercial-teal-mustard-workspace", "Teal and mustard workspace", "Office workspace with teal walls and mustard yellow feature columns", ["Commercial Projects", "Interior Painting"]),
  rc("residential-terracotta-villa", "Terracotta villa", "Villa exterior in cream and terracotta with dark brown trims at golden hour", ["Residential Projects", "Exterior Painting"]),
  rc("commercial-hotel-lobby", "Hotel lobby finish", "Hotel lobby with charcoal and gold beige walls (charcoal, gold beige, off white)", ["Commercial Projects", "Interior Painting"]),
  rc("residential-teal-living-room", "Teal accent living room", "Living room with a deep teal accent wall and warm beige walls", ["Residential Projects", "Interior Painting"]),
  rc("commercial-modern-office", "Modern office space", "Open-plan office with a navy blue feature wall (navy blue, light grey, white)", ["Commercial Projects", "Interior Painting"]),
  rc("residential-modern-exterior", "Modern exterior finish", "Modern house exterior in white, grey and wood brown", ["Residential Projects", "Exterior Painting"]),
  rc("commercial-hotel-room", "Hotel room interior", "Hotel room with a burgundy feature wall (burgundy, beige, cream)", ["Commercial Projects", "Interior Painting"]),
  rc("residential-elegant-living-room", "Elegant living room", "Living room with a teal blue wall (teal blue, warm beige, off white)", ["Residential Projects", "Interior Painting"]),
  rc("commercial-conference-room", "Conference room", "Conference room in warm grey and wood brown (warm grey, wood brown, off white)", ["Commercial Projects", "Interior Painting"]),
  rc("residential-calming-bedroom", "Calming bedroom", "Bedroom with an olive green wall (olive green, cream, white)", ["Residential Projects", "Interior Painting"]),
  rc("commercial-hotel-restaurant", "Hotel restaurant area", "Restaurant with sage green arched walls (sage green, cream, taupe)", ["Commercial Projects", "Interior Painting"]),
  rc("residential-texture-wall", "Texture wall finish", "Stone grey textured feature wall (stone grey, light grey, warm white)", ["Residential Projects", "Texture Painting"]),
  rc("residential-contemporary-exterior", "Contemporary exterior", "Contemporary house exterior in mustard yellow, cream and charcoal", ["Residential Projects", "Exterior Painting"]),
];

const td = (file: string, group: string, title: string, alt: string): ServicePhoto =>
  p("texture-designer", file, title, alt, group, ["Texture Painting", "Interior Painting"]);

export const textureDesignerPhotos: ServicePhoto[] = [
  td("feature-feather-relief", "Feature Walls", "Feather relief wall", "Tall backlit feature wall with sculpted cream and gold feather relief"),
  td("texture-rough-sage", "Textures", "Rough plaster texture", "Sage green rough plaster texture wall with a brass wall light"),
  td("designer-geometric-panels", "Designer Walls", "Geometric panel wall", "Diagonal sage and cream wall panels with gold strips and LED lighting"),
  td("feature-wave-relief", "Feature Walls", "Wave relief wall", "Living room wall with layered backlit wave relief above a sofa"),
  td("feature-calla-lily-bedroom", "Feature Walls", "Calla lily bedroom wall", "Bedroom wall with sculpted calla lily relief above an upholstered bed"),
  td("designer-embossed-tiles", "Designer Walls", "Embossed tile pattern", "Cream wall with embossed square tiles in arch and line patterns"),
  td("designer-sage-botanical", "Designer Walls", "Sage botanical wall", "Sage green wall with embossed leaf outlines behind a curved sofa"),
  td("designer-wave-slat-wall", "Designer Walls", "Wave slat wall", "Living room wall with a wave-shaped wooden slat panel and LED outline"),
  td("feature-lotus-relief", "Feature Walls", "Lotus relief wall", "Balcony wall with sculpted pink and white lotus relief"),
  td("texture-green-swirl", "Textures", "Embossed swirl texture", "Deep green embossed swirl texture wall behind an armchair"),
  td("texture-gold-leaf-botanical", "Textures", "Gold leaf botanical texture", "Distressed silver plaster texture with raised gold leaf botanical art"),
];

const wp = (file: string, group: string, title: string, alt: string): ServicePhoto =>
  p("waterproofing", file, title, alt, group, ["Waterproofing", group === "Terrace" ? "Residential Projects" : "Exterior Painting"]);

export const waterproofingPhotos: ServicePhoto[] = [
  wp("terrace-waterproofing-in-progress", "Terrace", "Terrace waterproofing in progress", "Workers rolling a grey waterproof coating across a rooftop terrace"),
  wp("wall-waterproofing-in-progress", "Walls", "Wall waterproofing in progress", "Worker applying a waterproof coating to a weathered exterior wall"),
  wp("terrace-sealed-finish", "Terrace", "Freshly sealed terrace", "Rooftop terrace with a finished grey waterproof coating and coved edges"),
  wp("wall-weatherproof-exterior", "Walls", "Weatherproof exterior wall", "Cream textured exterior wall with a protective weatherproof finish"),
];

/** Wall putty & surface preparation: reuses four waterproofing photos plus two of its own. */
export const surfacePreparationPhotos: ServicePhoto[] = [
  { ...waterproofingPhotos[1], group: "Preparation", categories: ["Interior Painting", "Exterior Painting"] },
  p("surface-preparation", "pipe-joint-sealing", "Pipe joint sealing", "Pipe joints and wall edges sealed and finished in white before painting", "Preparation", ["Interior Painting"]),
  { ...waterproofingPhotos[3], group: "Finished Surfaces", categories: ["Exterior Painting", "Residential Projects"] },
  p("surface-preparation", "bathroom-leak-repair", "Bathroom leak repair", "Technician sealing a damp, stained bathroom wall around a pipe before repair", "Preparation", ["Interior Painting", "Residential Projects"]),
  { ...waterproofingPhotos[0], group: "Preparation", categories: ["Residential Projects"] },
  { ...waterproofingPhotos[2], group: "Finished Surfaces", categories: ["Residential Projects"] },
];

const wd = (file: string, group: string, title: string, alt: string): ServicePhoto =>
  p("wood-polishing", file, title, alt, group, ["Wood Polishing", "Residential Projects"]);

export const woodPolishingPhotos: ServicePhoto[] = [
  wd("door-polishing-craftsman", "Doors", "Door polishing", "Craftsman hand-polishing a wooden door to a rich glossy finish"),
  wd("wood-polishing-collection", "Premium Finishes", "Door, furniture and premium wood finishes", "Collage of polished doors, wooden furniture and premium wood finishes"),
  wd("cabinet-polishing-craftsman", "Furniture", "Furniture polishing", "Craftsman polishing a wooden cabinet to bring out the natural grain"),
  wd("doors-furniture-premium-finishes", "Premium Finishes", "Doors, furniture and finishes", "Three panels showing a polished door, polished wooden furniture and a premium wood finish"),
  wd("wood-finishes-collage", "Furniture", "Wood polishing work", "Collage of polished doors, tables, cabinets and wooden surfaces"),
];

const ind = (file: string, group: string, title: string, alt: string, categories: ProjectCategory[] = ["Commercial Projects"]): ServicePhoto =>
  p("industrial-coatings", file, title, alt, group, categories);

export const industrialCoatingPhotos: ServicePhoto[] = [
  ind("steel-beam-spray-coating", "Steel Structures", "Steel beam spray coating", "Worker in safety gear spray-coating steel beams in deep blue inside a factory"),
  ind("epoxy-floor-coating", "Floor Coatings", "Epoxy floor coating", "Worker rolling a glossy grey epoxy coating onto an industrial concrete floor"),
  ind("factory-steel-structure-coating", "Steel Structures", "Factory steel structure coating", "Workers spray-painting steel structures and a large tank inside a factory"),
];
