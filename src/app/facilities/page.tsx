import React from "react";
import { Metadata } from "next";
import { clinicConfig } from "../../../clinic.config";
import { InteractiveGallery } from "@/components/InteractiveGallery";
import Link from "next/link";
import { Calendar, ShieldCheck, Sparkles, Clock, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Clinic Facilities & Operatory Suite | Satyabhama Dental Clinic Bhubaneswar",
  description:
    "Tour the clinical facilities at Satyabhama Dental Clinic in Saheed Nagar, Bhubaneswar. Advanced dental chair units, private consultation suites, reception lounge, and hospital-grade sterilization.",
};

export default function FacilitiesPage() {
  const facilityItems = [
    {
      id: "fac-new",
      title: "Doctor Clinical Operatory & Diagnostic Center",
      category: "Treatment Suites",
      description:
        "Operatory chamber featuring Dr. N. B. Panda, motorized clinical dental chair, dental X-ray monitor, and clinical instrumentation setup.",
      image: "/images/doctor/dr-n-b-panda-operatory.jpg",
    },
    {
      id: "fac-1",
      title: "Advanced Dental Operatory & Motorized Chair",
      category: "Treatment Suites",
      description:
        "Modern motorized dental chair with integrated shadowless LED lighting, digital radiographic screen, ultrasonic scaler, and high-volume suction.",
      image: "/images/treatment-room/dental-operatory.jpg",
    },
    {
      id: "fac-2",
      title: "Doctor Consultation & Diagnostic Suite",
      category: "Consultation",
      description:
        "Private consultation chamber where Dr. N. B. Panda performs intraoral evaluations, explains dental models, and plans tailored restorative roadmaps.",
      image: "/images/doctor/dr-n-b-panda-consultation.jpg",
    },
    {
      id: "fac-3",
      title: "Reception & Air-Conditioned Patient Lounge",
      category: "Patient Comfort",
      description:
        "Comfortable waiting area with dedicated reception counter, informative clinical displays, and calming aquarium.",
      image: "/images/reception/clinic-reception.jpg",
    },
    {
      id: "fac-4",
      title: "Clinic Entrance Hallway & Specialist Doctor Board",
      category: "Facility & Heritage",
      description:
        "Main entrance corridor displaying the team of doctors, operating schedule, and clinic milestones since 1989.",
      image: "/images/clinic/satyabhama-clinic-entrance.jpg",
    },
    {
      id: "fac-5",
      title: "Saheed Nagar Commercial Center (SATGATEWAY)",
      category: "Facility & Heritage",
      description:
        "Conveniently situated on Plot B/6 Saheed Nagar, Bhubaneswar with prominent signage and ground-floor staircase access.",
      image: "/images/clinic/satyabhama-clinic-exterior.jpg",
    },
    {
      id: "fac-6",
      title: "Achievements & Clinical Experience Board",
      category: "Facility & Heritage",
      description:
        "Display board showcasing Dr. N. B. Panda holding the FIH Odisha Hockey Men's World Cup trophy replica alongside patient treatment milestones.",
      image: "/images/clinic/clinic-achievements-board.jpg",
    },
    {
      id: "fac-7",
      title: "Preventive Hygiene & Educational Displays",
      category: "Patient Comfort",
      description:
        "Informative clinical posters guiding patients on correct brushing, tooth sensitivity management, and oral cancer self-examination.",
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
              <Sparkles className="w-3.5 h-3.5" />
              <span>Modern Infrastructure &amp; Hygiene</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Clinic Facilities &amp; Technology
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Designed to ensure impeccable sterility, patient tranquility, and advanced clinical precision in Saheed Nagar, Bhubaneswar.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Gallery Showcase */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveGallery items={facilityItems} />
        </div>
      </section>

      {/* Hospital-Grade Sterilization Protocols Section */}
      <section className="py-16 lg:py-20 bg-ivory border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-semibold text-royal tracking-widest uppercase flex items-center justify-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safety Above All</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              Strict Multi-Tier Sterilization Standards
            </h2>
            <div className="gold-accent-line-center w-20 mx-auto my-1" />
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
              Every instrument, operatory surface, and handpiece adheres to rigorous hospital infection-control guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-royal text-gold flex items-center justify-center font-bold text-xs">
                01
              </span>
              <h3 className="font-serif font-bold text-navy text-base">Class-B Vacuum Autoclaving</h3>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                All metallic instruments undergo ultrasonic cleaning followed by high-pressure, vacuum steam autoclaving to eliminate bacterial and viral spores.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-royal text-gold flex items-center justify-center font-bold text-xs">
                02
              </span>
              <h3 className="font-serif font-bold text-navy text-base">Sealed Pouch Verification</h3>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Sterilized instruments remain sealed in medical pouches with chemical indicator strips and are only unsealed in front of the patient.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
              <span className="w-8 h-8 rounded-full bg-royal text-gold flex items-center justify-center font-bold text-xs">
                03
              </span>
              <h3 className="font-serif font-bold text-navy text-base">Surface Barrier Disinfection</h3>
              <p className="text-xs text-charcoal-muted leading-relaxed">
                Operatory chairs, touchpoints, and light handles receive medical surface barriers and medical-grade virucidal disinfection between every patient.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/book-appointment"
              className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-md transition-colors"
            >
              <Calendar className="w-4 h-4 text-gold-light" />
              <span>Schedule a Visit to Satyabhama Dental Clinic</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
