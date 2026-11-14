import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { clinicConfig } from "../../clinic.config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MobileBottomBar } from "@/components/MobileBottomBar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.canonicalUrl),
  title: {
    default: "Dr. N. B. Panda Dentist Bhubaneswar | Satyabhama Dental Clinic Since 1989",
    template: "%s | Satyabhama Dental Clinic - Dr. N. B. Panda",
  },
  description:
    "Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar, led by Dr. N. B. Panda (Dental Surgeon & Smile Specialist). Providing advanced root canals, cosmetic dentistry, implants, and oral surgery since 1989.",
  keywords: [
    "Dr. N. B. Panda Dentist Bhubaneswar",
    "Dr. Nagendra Behari Panda",
    "Satyabhama Dental Clinic Bhubaneswar",
    "Dentist in Saheed Nagar",
    "Dental Surgeon Bhubaneswar",
    "Cosmetic Dentist Bhubaneswar",
    "Root Canal Treatment Bhubaneswar",
    "Dental Clinic Bhubaneswar",
    "Dental Implant Consultation Bhubaneswar",
    "BDS MIDA 69(A) UU Dentist Odisha",
  ],
  authors: [{ name: "Dr. Nagendra Behari Panda", url: clinicConfig.canonicalUrl }],
  creator: "Satyabhama Dental Clinic",
  publisher: "Dr. N. B. Panda",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: clinicConfig.canonicalUrl,
  },
  openGraph: {
    title: "Dr. N. B. Panda Dentist Bhubaneswar | Satyabhama Dental Clinic",
    description:
      "Advanced dental care centre in Saheed Nagar, Bhubaneswar. Led by Dr. N. B. Panda, Dental Surgeon & Smile Specialist. Serving patients with precision care since 1989.",
    url: clinicConfig.canonicalUrl,
    siteName: "Satyabhama Dental Clinic",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/doctor/dr-n-b-panda-portrait.jpg",
        width: 800,
        height: 1000,
        alt: "Dr. N. B. Panda Dental Surgeon Satyabhama Dental Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. N. B. Panda Dentist Bhubaneswar | Satyabhama Dental Clinic",
    description:
      "Advanced Dental Care Centre in Saheed Nagar, Bhubaneswar since 1989. Book consultation with Dr. N. B. Panda.",
    images: ["/images/doctor/dr-n-b-panda-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": `${clinicConfig.canonicalUrl}/#dentist`,
        name: "Satyabhama Dental Clinic",
        alternateName: "Dr. N. B. Panda Dental Care Clinic",
        description:
          "Advanced Dental Care Centre led by Dr. N. B. Panda, Dental Surgeon and Smile Specialist in Saheed Nagar, Bhubaneswar since 1989.",
        url: clinicConfig.canonicalUrl,
        telephone: clinicConfig.contact.primaryPhone,
        image: `${clinicConfig.canonicalUrl}/images/doctor/dr-n-b-panda-portrait.jpg`,
        logo: `${clinicConfig.canonicalUrl}/images/doctor/dr-n-b-panda-portrait.jpg`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Plot No. B/6, 1st Floor, SATGATEWAY Building, Saheed Nagar",
          addressLocality: "Bhubaneswar",
          addressRegion: "Odisha",
          postalCode: "751007",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 20.2925,
          longitude: 85.8453,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday", "Monday", "Tuesday", "Thursday", "Friday"],
            opens: "10:00",
            closes: "14:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday", "Monday", "Tuesday", "Thursday", "Friday"],
            opens: "16:00",
            closes: "20:30",
          },
        ],
        founder: {
          "@type": "Person",
          name: "Dr. Nagendra Behari Panda",
          jobTitle: "Dental Surgeon & Smile Specialist",
          description: "BDS, MIDA, Regd. 69(A) UU with over 35 years clinical practice in Bhubaneswar.",
          alumniOf: {
            "@type": "EducationalOrganization",
            name: "SCB Medical College Dental Wing, Cuttack",
          },
        },
        medicalSpecialty: [
          "Dentistry",
          "Cosmetic Dentistry",
          "Endodontics",
          "Oral and Maxillofacial Surgery",
          "Orthodontics",
          "Prosthodontics",
        ],
      },
      {
        "@type": "Person",
        "@id": `${clinicConfig.canonicalUrl}/#doctor`,
        name: "Dr. Nagendra Behari Panda",
        alternateName: "Dr. N. B. Panda",
        jobTitle: "Dental Surgeon | Smile & Cosmetic Dental Specialist",
        worksFor: {
          "@id": `${clinicConfig.canonicalUrl}/#dentist`,
        },
        image: `${clinicConfig.canonicalUrl}/images/doctor/dr-n-b-panda-portrait.jpg`,
        sameAs: [clinicConfig.canonicalUrl],
      },
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans text-charcoal bg-white antialiased min-h-screen flex flex-col selection:bg-gold selection:text-navy pb-20 lg:pb-0">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
        <MobileBottomBar />
      </body>
    </html>
  );
}
