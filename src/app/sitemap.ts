import type { MetadataRoute } from "next";
import { clinicConfig } from "@/clinic.config";
import { absoluteUrl, pageSEO } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Do not invent lastModified timestamps on every build. Add them only when
  // actual, maintained content revision dates are available.
  return [
    ...Object.keys(pageSEO).map((path) => ({ url: absoluteUrl(path) })),
    ...clinicConfig.services.map((service) => ({
      url: absoluteUrl(`/treatments/${service.slug}`),
      images: [absoluteUrl(service.image)],
    })),
    ...clinicConfig.educationArticles.map((article) => ({
      url: absoluteUrl(`/education/${article.slug}`),
      images: [absoluteUrl(article.image)],
    })),
  ];
}
