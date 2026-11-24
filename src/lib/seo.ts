import type { Metadata } from "next";
import { clinicConfig } from "@/clinic.config";

export const siteName = "Satyabhama Dental Clinic";
export const siteUrl = clinicConfig.canonicalUrl.replace(/\/+$/, "");
export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();

interface PageSEO {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

// Each public route owns its canonical and social metadata. Do not put a
// homepage canonical in the root layout: descendants would inherit it.
export const pageSEO = {
  "/": {
    title: "Dentist in Saheed Nagar, Bhubaneswar | Satyabhama Dental Clinic",
    description: "Visit Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar for dental care with Dr. N. B. Panda. Serving patients since 1989. Request a consultation.",
  },
  "/about-doctor": {
    title: "Dr. N. B. Panda, Dentist in Bhubaneswar",
    description: "Meet Dr. Nagendra Behari Panda, founder of Satyabhama Dental Clinic. Explore his qualifications, clinical experience and dental team in Bhubaneswar.",
    image: clinicConfig.doctor.primaryPhoto,
    imageAlt: "Dr. N. B. Panda at Satyabhama Dental Clinic",
  },
  "/treatments": {
    title: "Dental Treatments in Bhubaneswar",
    description: "Explore root canal treatment, dental implants, braces, cosmetic dentistry and restorative care at Satyabhama Dental Clinic, Saheed Nagar, Bhubaneswar.",
  },
  "/facilities": {
    title: "Dental Clinic Facilities in Saheed Nagar",
    description: "See the treatment rooms, consultation suite, reception and patient facilities at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar.",
  },
  "/gallery": {
    title: "Clinic Photos & Dental Team Gallery",
    description: "View photos of Dr. N. B. Panda, the dental team, clinic interiors and certificates at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar.",
  },
  "/education": {
    title: "Dental Health & Oral Care Guides",
    description: "Read patient guides on brushing, flossing, tooth sensitivity, oral cancer awareness and root canal treatment from Satyabhama Dental Clinic.",
  },
  "/contact": {
    title: "Contact, Directions & Clinic Hours",
    description: "Find Satyabhama Dental Clinic at Plot B/6, SATGATEWAY, Saheed Nagar, Bhubaneswar. Check clinic hours, phone numbers and directions before your visit.",
  },
  "/locations": {
    title: "Dental Clinic Locations in Bhubaneswar & Khordha",
    description: "Find our Saheed Nagar clinic and appointment-based consultations in Jayadev Vihar and Khordha. View addresses, directions and location phone numbers.",
  },
  "/book-appointment": {
    title: "Book a Dental Appointment in Bhubaneswar",
    description: "Request a dental consultation with Dr. N. B. Panda at Satyabhama Dental Clinic. Choose your treatment and location; the clinic will confirm availability.",
  },
  "/privacy-policy": {
    title: "Patient Privacy Policy",
    description: "Read how Satyabhama Dental Clinic handles appointment information, patient privacy and enquiries about personal data.",
  },
  "/terms-and-conditions": {
    title: "Appointment Terms & Medical Disclaimer",
    description: "Read Satyabhama Dental Clinic's terms for provisional appointments, consultation arrangements and the use of dental health information on this website.",
  },
} satisfies Record<string, PageSEO>;

// Human-readable phrases for search intent; the clinical service names stay in
// the body. No rankings, treatment outcomes or unverified prices are promised.
export const treatmentSEO: Record<string, PageSEO> = {
  "general-dentistry": {
    title: "Dental Checkups & Cleaning in Bhubaneswar",
    description: "Book a dental checkup in Saheed Nagar, Bhubaneswar. Explore preventive care, professional cleaning and oral hygiene guidance at Satyabhama Dental Clinic.",
  },
  "root-canal-treatment": {
    title: "Root Canal Treatment in Bhubaneswar",
    description: "Learn about root canal treatment at Satyabhama Dental Clinic, Saheed Nagar, Bhubaneswar. Explore the procedure, common questions and consultation options.",
  },
  "oral-surgery": {
    title: "Oral Surgery & Tooth Extraction in Bhubaneswar",
    description: "Explore tooth extraction, wisdom tooth and oral surgery consultations with the dental team at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar.",
  },
  "cosmetic-dentistry": {
    title: "Cosmetic Dentistry & Smile Design in Bhubaneswar",
    description: "Explore smile design, teeth whitening and cosmetic dental care with Dr. N. B. Panda at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar.",
  },
  "orthodontic-dentistry": {
    title: "Braces & Orthodontic Treatment in Bhubaneswar",
    description: "Explore braces, clear aligners and orthodontic consultations at Satyabhama Dental Clinic, Saheed Nagar, Bhubaneswar. Discuss options with our dental team.",
  },
  "dental-implants": {
    title: "Dental Implants in Bhubaneswar",
    description: "Considering dental implants in Bhubaneswar? Learn about implant consultations, treatment stages and common questions at Satyabhama Dental Clinic.",
  },
  prosthodontics: {
    title: "Dental Crowns, Bridges & Dentures in Bhubaneswar",
    description: "Explore dental crowns, bridges and dentures for missing or damaged teeth at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar. Request a consultation.",
  },
  "laser-dentistry": {
    title: "Laser Dentistry in Bhubaneswar",
    description: "Learn about laser dentistry and soft-tissue dental procedures at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar. Discuss suitability with our team.",
  },
  "maxillofacial-prosthetics": {
    title: "Maxillofacial Prosthetics in Bhubaneswar",
    description: "Learn about maxillofacial prosthetics, including obturators and rehabilitative dental care, at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar.",
  },
};

export const articleTitles: Record<string, string> = {
  "oral-cancer-awareness-and-self-examination": "Oral Cancer Warning Signs & Self-Examination",
  "correct-brushing-techniques-for-life": "How to Brush & Floss Your Teeth",
  "understanding-and-treating-tooth-sensitivity": "Tooth Sensitivity: Causes & Treatment Options",
  "why-preserving-your-natural-tooth-matters": "Root Canal Therapy & Preserving Natural Teeth",
};

export function createMetadata(path: string, data: PageSEO, type: "website" | "article" = "website"): Metadata {
  const title = path === "/" ? data.title : `${data.title} | ${siteName}`;
  const image = {
    url: absoluteUrl(data.image ?? "/images/clinic/satyabhama-clinic-exterior.jpg"),
    alt: data.imageAlt ?? "Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar",
  };
  return {
    title: { absolute: title },
    description: data.description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title, description: data.description, url: absoluteUrl(path), siteName, locale: "en_IN", type, images: [image] },
    twitter: { card: "summary_large_image", title, description: data.description, images: [image] },
  };
}

export const relatedTreatments: Record<string, string[]> = {
  "oral-cancer-awareness-and-self-examination": ["general-dentistry", "oral-surgery"],
  "correct-brushing-techniques-for-life": ["general-dentistry"],
  "understanding-and-treating-tooth-sensitivity": ["general-dentistry", "root-canal-treatment"],
  "why-preserving-your-natural-tooth-matters": ["root-canal-treatment", "prosthodontics"],
};
