import { MetadataRoute } from "next";
import { clinicConfig } from "../../clinic.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin/"],
      },
    ],
    sitemap: `${clinicConfig.canonicalUrl}/sitemap.xml`,
  };
}
