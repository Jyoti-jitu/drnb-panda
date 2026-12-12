import React from "react";
import { createMetadata, pageSEO } from "@/lib/seo";
import { InteractiveGallery } from "@/components/InteractiveGallery";
import { Camera, Sparkles } from "lucide-react";

export const metadata = createMetadata("/gallery", pageSEO["/gallery"]);

export default function GalleryPage() {
  const galleryItems = [
    {
      id: "gal-operatory-new",
      title: "Dr. N. B. Panda in Clinical Operatory Suite",
      category: "Doctor & Consultation",
      description:
        "Dr. Nagendra Behari Panda in his treatment suite beside the motorized dental chair, digital intraoral monitor, and comprehensive dental services wall.",
      image: "/images/doctor/dr-n-b-panda-operatory.jpg",
    },
    {
      id: "gal-1",
      title: "Dr. Nagendra Behari Panda (Consultation Desk)",
      category: "Doctor & Consultation",
      description:
        "Dr. N. B. Panda seated at his clinical desk surrounded by dental anatomical models, awards, and the modern operatory.",
      image: "/images/doctor/dr-n-b-panda-consultation.jpg",
    },
    {
      id: "gal-2",
      title: "Dr. N. B. Panda - Clinical Portrait",
      category: "Doctor & Consultation",
      description:
        "Dr. Panda standing beside the dental care instructions infographic in white clinical coat.",
      image: "/images/doctor/dr-n-b-panda-portrait.jpg",
    },
    {
      id: "gal-3",
      title: "Advanced Dental Operatory & Motorized Chair",
      category: "Treatment Operatories",
      description:
        "High-precision dental operatory equipped with digital radiographic monitor, LED illumination, and clean ergonomic arrangement.",
      image: "/images/treatment-room/dental-operatory.jpg",
    },
    {
      id: "gal-4",
      title: "Clinic Reception & Patient Waiting Lounge",
      category: "Reception & Lounge",
      description:
        "Reception counter with tooth logo, comfortable lounge seating, aquarium, and patient credentials showcase.",
      image: "/images/reception/clinic-reception.jpg",
    },
    {
      id: "gal-5",
      title: "Satyabhama Dental Clinic Entrance & Doctor Board",
      category: "Reception & Lounge",
      description:
        "Hallway entrance featuring the multidisciplinary specialist doctors roster, OPD hours, and emergency line.",
      image: "/images/clinic/satyabhama-clinic-entrance.jpg",
    },
    {
      id: "gal-6",
      title: "Exterior Street View - SATGATEWAY Saheed Nagar",
      category: "Clinic Exterior",
      description:
        "Building facade on Plot B/6 Saheed Nagar with illuminated signage and stair access.",
      image: "/images/clinic/satyabhama-clinic-exterior.jpg",
    },
    {
      id: "gal-7",
      title: "SCB Medical College Dental Wing Historic Citation",
      category: "Awards & Citations",
      description:
        "Framed citation honoring Dr. Nagendra Behari Panda's institutional foundation at the Dental Wing of SCB Medical College.",
      image: "/images/certificates/scb-medical-college.jpg",
    },
    {
      id: "gal-8",
      title: "IDEA 2022 Moderator Award Plaque",
      category: "Awards & Citations",
      description:
        "Plaque awarded to Dr. Nagendra Behari Panda as Moderator at the International Dental Education Assembly.",
      image: "/images/certificates/idea-2022-award.jpg",
    },
    {
      id: "gal-9",
      title: "FAMDENT Inter-Disciplinary Orthodontics Certificate",
      category: "Awards & Citations",
      description:
        "Certificate of Attendance awarded to Dr. N. B. Panda for continuing education in modern orthodontics.",
      image: "/images/certificates/famdent-orthodontics-certificate.jpg",
    },
    {
      id: "gal-10",
      title: "Dr. Reddy's 'My Mission is to Spread Smiles' Citation",
      category: "Awards & Citations",
      description:
        "Public health oral awareness citation honoring Dr. N. B. Panda's commitment to patient smiles.",
      image: "/images/certificates/dr-reddys-mission-smiles.jpg",
    },
    {
      id: "gal-13",
      title: "Guinness World Records Official Attempt, Sun Pharma 2022",
      category: "Awards & Citations",
      description:
        "Sun Pharma participation certificate for the Guinness World Records attempt for the largest online video album of people declaring support, held in Mumbai on 31 August 2022.",
      image: "/images/certificates/guinness-sun-pharma-2022.png",
    },
    {
      id: "gal-14",
      title: "Dentsply Academy & IDA Odisha Laser Dentistry Certificate",
      category: "Awards & Citations",
      description:
        "Certificate for a lecture with hands-on training in laser applications in dentistry and retreatment endodontics, awarded 6 CDE points in Bhubaneswar on 30 August 2012.",
      image: "/images/certificates/dentsply-ida-laser-2012.png",
    },
    {
      id: "gal-15",
      title: "30th National Conference on Mind-Body Medicine, 2014",
      category: "Awards & Citations",
      description:
        "Certificate recognizing participation at the Mind-Body Medicine conference held at Gyan Sarovar, Mount Abu, from 1 to 4 August 2014.",
      image: "/images/certificates/mind-body-medicine-2014.png",
    },
    {
      id: "gal-11",
      title: "Oral Cancer Signs, Symptoms & Self-Examination Guide",
      category: "Patient Education",
      description:
        "Clinical wall guide at Satyabhama Dental Clinic detailing self-examination steps and symptoms.",
      image: "/images/education/oral-cancer-guide.jpg",
    },
    {
      id: "gal-12",
      title: "Daily Dental Care & Sensitivity Guidance Frames",
      category: "Patient Education",
      description:
        "Educational wall posters on proper brushing technique and managing dentin hypersensitivity.",
      image: "/images/education/dental-care-tips-frames.jpg",
    },
  ];

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <Camera className="w-3.5 h-3.5" />
              <span>Authentic Clinical Photography</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Satyabhama Dental Clinic Gallery
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore authentic glimpses of our clinical suites, team, facilities, academic honors,
              and patient education displays in Bhubaneswar.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveGallery
            items={galleryItems}
            categories={[
              "All",
              "Doctor & Consultation",
              "Treatment Operatories",
              "Reception & Lounge",
              "Awards & Citations",
              "Patient Education",
              "Clinic Exterior",
            ]}
          />
        </div>
      </section>
    </div>
  );
}
