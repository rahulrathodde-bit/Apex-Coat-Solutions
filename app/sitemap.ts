import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...services.filter((s) => s.href).map((s) => ({ url: `${site.url}${s.href}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
