import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { clinicConfig } from "../../../clinic.config";
import {
  Award,
  CheckCircle2,
  Calendar,
  BookOpen,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Dr. N. B. Panda | Dental Surgeon & Smile Specialist Bhubaneswar",
  description:
    "Meet Dr. Nagendra Behari Panda (BDS, MIDA, Regd. 69(A) UU). Founder of Satyabhama Dental Clinic in Bhubaneswar with 35+ years clinical expertise in smile aesthetics, cosmetic dentistry, and comprehensive oral surgery.",
};

export default function AboutDoctorPage() {
  return (
    <div className="bg-white">
      {/* Page Header Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span>Meet Your Dentist</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Dr. Nagendra Behari Panda
            </h1>
            <p className="text-sm sm:text-base text-gold-light font-medium">
              Dental Surgeon &nbsp;|&nbsp; Smile &amp; Cosmetic Dental Specialist
            </p>
            <p className="text-xs sm:text-sm text-slate-300 pt-1 leading-relaxed">
              BDS, MIDA • Dental Registration Ref: 69(A) UU • Practicing in Bhubaneswar Since 1989
            </p>
          </div>
        </div>
      </section>

      {/* Main Biography & Editorial Split */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Authentic Portrait Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-white p-3 rounded-xl border border-slate-200 shadow-premium">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                  <Image
                    src={clinicConfig.doctor.primaryPhoto}
                    alt="Dr. Nagendra Behari Panda - Lead Dental Surgeon at Satyabhama Dental Clinic"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-4 text-center space-y-1">
                  <h2 className="font-serif font-bold text-lg text-navy">
                    Dr. Nagendra Behari Panda
                  </h2>
                  <p className="text-xs text-royal font-medium">
                    Dental Surgeon &amp; Clinical Director
                  </p>
                  <p className="text-[11px] text-charcoal-muted">
                    Satyabhama Dental Clinic, Bhubaneswar
                  </p>
                </div>
              </div>

              {/* Consultation Desk Authentic Photograph */}
              <div className="bg-ivory rounded-xl p-4 border border-slate-200 space-y-3">
                <p className="text-xs font-bold text-navy uppercase tracking-wider">
                  Clinical Consultation Suite
                </p>
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-slate-200">
                  <Image
                    src={clinicConfig.doctor.deskPhoto}
                    alt="Dr. N. B. Panda at consultation desk in Bhubaneswar clinic"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
                <p className="text-[11px] text-charcoal-muted leading-tight">
                  One-on-one patient diagnostic review and anatomical evaluation at Saheed Nagar.
                </p>
              </div>
            </div>

            {/* Right Column: Biography & Career Highlights */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
                  Dedication to Clinical Integrity &amp; Enduring Smiles
                </h3>
                <div className="gold-accent-line w-20" />
                <div className="space-y-4 text-sm sm:text-base text-charcoal/90 leading-relaxed font-normal">
                  {clinicConfig.doctor.fullBio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Qualifications Verified from Supplied Clinic Material */}
              <div className="bg-ivory rounded-xl p-6 sm:p-7 border border-gold/30 space-y-4">
                <h4 className="text-sm font-bold text-navy uppercase tracking-wider flex items-center space-x-2">
                  <GraduationCap className="w-4 h-4 text-royal" />
                  <span>Verified Qualifications &amp; Accreditations</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {clinicConfig.doctor.qualifications.map((q, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-3 rounded-lg border border-slate-200 flex items-start space-x-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-navy">{q.title}</p>
                        {q.institution && (
                          <p className="text-[11px] text-charcoal-muted">{q.institution}</p>
                        )}
                        {q.verificationNote && (
                          <span className="text-[10px] text-gold-dark font-medium block mt-0.5">
                            {q.verificationNote}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Philosophy */}
              <div className="space-y-3">
                <h4 className="text-lg font-serif font-bold text-navy">
                  Clinical Care Philosophy
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-charcoal">
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                    <p className="font-bold text-navy text-sm">Natural Tooth Preservation</p>
                    <p className="text-charcoal-muted leading-relaxed">
                      We prioritize conservative endodontic and restorative procedures that save your natural root anatomy over aggressive premature extractions.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                    <p className="font-bold text-navy text-sm">Harmonious Smile Aesthetics</p>
                    <p className="text-charcoal-muted leading-relaxed">
                      Cosmetic interventions are calibrated to individual facial contours, ensuring authentic, natural-looking radiance rather than artificial appearances.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-md transition-colors"
                >
                  <Calendar className="w-4 h-4 text-gold-light" />
                  <span>Book Consultation with Dr. Panda</span>
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex items-center space-x-2 bg-white hover:bg-slate-50 text-navy font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-md border border-slate-300 transition-colors"
                >
                  <span>Explore Dental Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications and Awards Gallery */}
      <section className="py-16 lg:py-20 bg-ivory border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
              <Award className="w-3.5 h-3.5 text-gold" />
              <span>Institutional Recognition</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              Certifications, Awards &amp; Academic Honors
            </h3>
            <div className="gold-accent-line-center w-20 mx-auto my-1" />
            <p className="text-xs sm:text-sm text-charcoal-muted">
              Authentic framed citations and academic honors displayed at Satyabhama Dental Clinic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clinicConfig.certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm clinic-card-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square w-full bg-slate-50 border-b border-slate-100">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-contain p-3"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] font-mono text-royal bg-royal/10 px-2 py-0.5 rounded">
                      {cert.type}
                    </span>
                    <h4 className="font-serif font-bold text-sm text-navy">{cert.title}</h4>
                    <p className="text-xs text-charcoal-muted leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Associated Specialist Doctors Team */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
              <Users className="w-3.5 h-3.5 text-gold" />
              <span>Multidisciplinary Care Team</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              Specialist Dental Team
            </h3>
            <div className="gold-accent-line-center w-20 mx-auto my-1" />
            <p className="text-xs sm:text-sm text-charcoal-muted">
              As prominently featured on the Satyabhama Dental Clinic entrance roster.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clinicConfig.teamDoctors.map((doc, idx) => (
              <div
                key={idx}
                className="bg-ivory rounded-xl p-5 border border-slate-200/90 space-y-2 clinic-card-shadow"
              >
                <div className="w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center font-serif font-bold text-sm mb-3">
                  0{idx + 1}
                </div>
                <h4 className="font-serif font-bold text-navy text-base">{doc.name}</h4>
                <p className="text-xs font-semibold text-royal">{doc.designation}</p>
                <p className="text-[11px] text-charcoal-muted">{doc.qualification}</p>
                <p className="text-xs text-charcoal pt-2 border-t border-slate-200/80">
                  {doc.specialty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
