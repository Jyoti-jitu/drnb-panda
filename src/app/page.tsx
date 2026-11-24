import { createMetadata, pageSEO } from "@/lib/seo";
import React from "react";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { DoctorProfilePreview } from "@/components/DoctorProfilePreview";
import { ServicesGrid } from "@/components/ServicesGrid";
import { FacilitiesPreview } from "@/components/FacilitiesPreview";
import { PatientEducationPreview } from "@/components/PatientEducationPreview";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LocationPreview } from "@/components/LocationPreview";
import { AppointmentForm } from "@/components/AppointmentForm";
import { clinicConfig } from "../../clinic.config";
import { Calendar, Clock, Award, Shield, CheckCircle2, Phone } from "lucide-react";

export const metadata = createMetadata("/", pageSEO["/"]);

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (Spacious 50/50 split-screen editorial with authentic Dr. N. B. Panda portrait) */}
      <Hero />

      {/* 2. Trust Credentials Micro-bar */}
      <TrustBar />

      {/* 3. Doctor Introduction & Credentials */}
      <DoctorProfilePreview />

      {/* 4. Specialized Dental Treatments & Services (All 9 treatments) */}
      <ServicesGrid />

      {/* 5. Clinic History & Timeline ("Providing Dental Care Since 1989") */}
      <section className="py-16 lg:py-24 bg-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase inline-flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>35+ Years of Clinical Heritage</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Providing Dental Care Since 1989
            </h2>
            <div className="gold-accent-line-center w-24 mx-auto my-2" />
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Founded on principles of clinical honesty, continuous education, and gentle patient care,
              Satyabhama Dental Clinic has served multiple generations of families in Bhubaneswar.
            </p>
          </div>

          {/* Historical Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-navy-800/90 rounded-xl p-6 border border-navy-700 space-y-3 relative">
              <span className="text-2xl font-serif font-bold text-gold">1989</span>
              <h3 className="text-base font-bold text-white">Foundation in Bhubaneswar</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dr. N. B. Panda establishes Satyabhama Dental Clinic in Saheed Nagar, committed to accessible, ethical oral healthcare.
              </p>
            </div>

            <div className="bg-navy-800/90 rounded-xl p-6 border border-navy-700 space-y-3 relative">
              <span className="text-2xl font-serif font-bold text-gold">2000s</span>
              <h3 className="text-base font-bold text-white">Advanced Cosmetic &amp; Ortho</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Expansion into specialized smile design, R. Orthodontic appliance fabrication, and continuing dental education.
              </p>
            </div>

            <div className="bg-navy-800/90 rounded-xl p-6 border border-navy-700 space-y-3 relative">
              <span className="text-2xl font-serif font-bold text-gold">2010s</span>
              <h3 className="text-base font-bold text-white">Laser &amp; Implantology Suite</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Integration of certified soft-tissue diode laser dentistry and modern osseointegrated dental implant restorations.
              </p>
            </div>

            <div className="bg-navy-800/90 rounded-xl p-6 border border-navy-700 space-y-3 relative">
              <span className="text-2xl font-serif font-bold text-gold">Present</span>
              <h3 className="text-base font-bold text-white">Multidisciplinary Dental Wing</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Comprehensive specialty team covering Maxillofacial Surgery, Orthodontics, and Endodontics under Dr. Panda&apos;s senior guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Facilities & Operatory Preview */}
      <FacilitiesPreview />

      {/* 7. Patient Education Centre Preview */}
      <PatientEducationPreview />

      {/* 8. Patient Testimonials */}
      <TestimonialsSection />

      {/* 9. Direct In-Page Appointment Booking Section */}
      <section id="book" className="py-16 lg:py-24 bg-ivory border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Why Book with Satyabhama Dental Clinic */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-royal tracking-widest uppercase flex items-center space-x-2">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>Clinical Consultation</span>
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-navy">
                  Schedule Your Dental Consultation
                </h2>
                <div className="gold-accent-line w-20" />
              </div>

              <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed">
                Take the first step toward enduring oral health and a confident smile.
                Submit your preferred consultation slot, and our clinical coordinator will reach out to confirm your timing.
              </p>

              <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-4">
                <h3 className="text-xs font-bold text-navy uppercase tracking-wider">
                  What to Expect During Your Visit
                </h3>

                <ul className="space-y-3 text-xs text-charcoal">
                  <li className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Thorough intraoral clinical evaluation by Dr. N. B. Panda</span>
                  </li>
                  <li className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Digital radiographic assessment and diagnosis demonstration</span>
                  </li>
                  <li className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Transparent, conservative treatment roadmap with honest estimates</span>
                  </li>
                  <li className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <span>Hospital-grade sterile protocols protecting every patient</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-royal/10 border border-royal/20 rounded-lg flex items-center space-x-3 text-xs text-royal">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <div>
                  <span className="font-semibold block">Need Urgent Assistance?</span>
                  <span>Call our direct clinic reception line: <strong>{clinicConfig.contact.primaryPhone}</strong></span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Appointment Form */}
            <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-slate-200/90 shadow-premium">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <h3 className="text-xl font-serif font-bold text-navy">
                  Book an Appointment
                </h3>
                <p className="text-xs text-charcoal-muted mt-1">
                  Fill in your details below. You will receive a unique reference code immediately upon submission.
                </p>
              </div>

              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Clinic Locations & Contact Details */}
      <LocationPreview />
    </>
  );
}
