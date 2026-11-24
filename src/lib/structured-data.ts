import { clinicConfig } from "@/clinic.config";
import { absoluteUrl, siteName } from "./seo";

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function to24Hour(time: string) {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) throw new Error(`Invalid clinic opening time: ${time}`);
  const hour = Number(match[1]) % 12 + (match[3].toUpperCase() === "PM" ? 12 : 0);
  return `${String(hour).padStart(2, "0")}:${match[2]}`;
}

export function clinicSchema() {
  const location = clinicConfig.locations.find((item) => item.isPrimary)!;
  const openingHoursSpecification = clinicConfig.timings.schedule
    .filter((day) => day.isOpen)
    .flatMap((day) => [day.morning, day.evening].map((period) => {
      const [opens, closes] = period.split(/\s*[–-]\s*/);
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${day.day}`,
        opens: to24Hour(opens),
        closes: to24Hour(closes),
      };
    }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl(),
        name: siteName,
        inLanguage: "en-IN",
        publisher: { "@id": absoluteUrl("/#dentist") },
      },
      {
        "@type": "Dentist",
        "@id": absoluteUrl("/#dentist"),
        name: siteName,
        url: absoluteUrl(),
        description: "Dental care in Saheed Nagar, Bhubaneswar, serving patients since 1989.",
        foundingDate: String(clinicConfig.estYear),
        telephone: clinicConfig.contact.primaryPhone.replace(/\s+/g, ""),
        email: clinicConfig.contact.email,
        image: absoluteUrl("/images/clinic/satyabhama-clinic-exterior.jpg"),
        logo: absoluteUrl("/images/branding/satyabhama-dental-clinic-logo.png"),
        hasMap: location.googleMapsLink,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${location.addressLine1}, ${location.addressLine2}`,
          addressLocality: location.city,
          addressRegion: location.state,
          postalCode: location.pincode,
          addressCountry: "IN",
        },
        openingHoursSpecification,
        founder: { "@id": absoluteUrl("/#doctor") },
      },
      {
        "@type": "Person",
        "@id": absoluteUrl("/#doctor"),
        name: clinicConfig.doctor.fullName,
        alternateName: clinicConfig.doctor.name,
        jobTitle: clinicConfig.doctor.designation,
        url: absoluteUrl("/about-doctor"),
        image: absoluteUrl(clinicConfig.doctor.primaryPhoto),
        worksFor: { "@id": absoluteUrl("/#dentist") },
      },
    ],
  };
}
