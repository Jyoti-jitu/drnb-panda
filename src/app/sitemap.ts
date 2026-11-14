import { MetadataRoute } from "next";
import { clinicConfig } from "../../clinic.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = clinicConfig.canonicalUrl;
  const now = new Date();

  const coreRoutes = [
    "",
    "/about-doctor",
    "/treatments",
    "/facilities",
    "/gallery",
    "/education",
    "/contact",
    "/locations",
    "/book-appointment",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route.startsWith("/treatments") || route === "/about-doctor" ? 0.9 : 0.8,
  }));

  const treatmentRoutes = clinicConfig.services.map((service) => ({
    url: `${baseUrl}/treatments/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const educationRoutes = clinicConfig.educationArticles.map((article) => ({
    url: `${baseUrl}/education/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...coreRoutes, ...treatmentRoutes, ...educationRoutes];
}
