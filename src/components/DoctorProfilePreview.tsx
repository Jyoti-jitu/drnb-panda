import React from "react";
import Image from "next/image";
import Link from "next/link";
import { clinicConfig } from "../../clinic.config";
import { Award, CheckCircle2, ArrowRight, Calendar, BookOpen } from "lucide-react";

interface DoctorProfilePreviewProps {
  onOpenBooking?: () => void;
}

export const DoctorProfilePreview: React.FC<DoctorProfilePreviewProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-16 lg:py-24 bg-ivory border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Doctor Authentic Image Gallery Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative bg-white p-3 rounded-xl border border-slate-200 shadow-premium">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-100">
                <Image
                  src={clinicConfig.doctor.consultationPhoto}
                  alt="Dr. N. B. Panda at consultation desk in Satyabhama Dental Clinic"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
              <div className="p-3 text-center">
                <p className="text-xs font-serif font-bold text-navy">
                  Dr. Nagendra Behari Panda
                </p>
                <p className="text-[11px] text-royal font-medium">
                  Dental Surgeon &amp; Clinical Lead at Satyabhama Dental Clinic
                </p>
              </div>
            </div>

            {/* Authentic Certifications Row */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="space-y-1">
                <div className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white group cursor-pointer shadow-2xs">
                  <Image
                    src="/images/certificates/scb-medical-college.jpg"
                    alt="SCB Medical College Dental Wing citation"
                    fill
                    sizes="(max-width: 640px) 30vw, 150px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1.5 text-center">
                    <span className="text-[10px] text-white font-semibold">SCB Dental Wing</span>
                  </div>
                </div>
                <p className="text-[10px] sm:text-xs text-center font-medium text-charcoal truncate">
                  SCB Dental Wing
                </p>
              </div>

              <div className="space-y-1">
                <div className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white group cursor-pointer shadow-2xs">
                  <Image
                    src="/images/certificates/idea-2022-award.jpg"
                    alt="IDEA 2022 Moderator Award Plaque"
                    fill
                    sizes="(max-width: 640px) 30vw, 150px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1.5 text-center">
                    <span className="text-[10px] text-white font-semibold">IDEA 2022</span>
                  </div>
                </div>
                <p className="text-[10px] sm:text-xs text-center font-medium text-charcoal truncate">
                  IDEA 2022 Award
                </p>
              </div>

              <div className="space-y-1">
                <div className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 bg-white group cursor-pointer shadow-2xs">
                  <Image
                    src="/images/certificates/dr-reddys-mission-smiles.jpg"
                    alt="Dr. Reddy's Mission Smiles Citation"
                    fill
                    sizes="(max-width: 640px) 30vw, 150px"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-1.5 text-center">
                    <span className="text-[10px] text-white font-semibold">Spread Smiles</span>
                  </div>
                </div>
                <p className="text-[10px] sm:text-xs text-center font-medium text-charcoal truncate">
                  Spread Smiles
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Biography & Qualifications */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-royal tracking-widest uppercase flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-gold"></span>
                <span>Meet Your Dentist</span>
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-navy">
                Dr. Nagendra Behari Panda
              </h2>
              <p className="text-sm sm:text-base font-semibold text-royal">
                Dental Surgeon | Smile &amp; Cosmetic Dental Specialist
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-charcoal/90 leading-relaxed font-normal">
              <p>
                Dr. N. B. Panda is a senior dental practitioner associated with Satyabhama Dental Clinic,
                Bhubaneswar. His professional profile encompasses general dentistry, smile and cosmetic
                dental care, orthodontic appliance design and a range of restorative and surgical dental
                procedures.
              </p>
              <p className="text-sm text-charcoal-muted">
                With a Bachelor of Dental Surgery (BDS) rooted in the prestigious Dental Wing of SCB
                Medical College and holding registration reference <strong>69(A) UU</strong>, Dr. Panda
                has continuously championed conservative dentistry, patient comfort, and lifelong tooth
                preservation since founding the clinic in 1989.
              </p>
            </div>

            {/* Verified Qualifications List from Genuine Clinic Material */}
            <div className="bg-white rounded-lg p-5 border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold text-navy uppercase tracking-wider flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-gold" />
                <span>Verified Credentials &amp; Certifications</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {clinicConfig.doctor.qualifications.slice(0, 6).map((q, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-charcoal">
                    <CheckCircle2 className="w-3.5 h-3.5 text-royal flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-navy">{q.title}</span>
                      {q.institution && (
                        <span className="text-charcoal-muted block text-[11px] leading-tight">
                          {q.institution}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about-doctor"
                className="inline-flex items-center space-x-2 bg-navy hover:bg-navy-700 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-md transition-colors"
              >
                <BookOpen className="w-4 h-4 text-gold-light" />
                <span>Read Full Professional Biography</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {onOpenBooking ? (
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-md transition-colors border border-royal-700"
                >
                  <Calendar className="w-4 h-4 text-gold-light" />
                  <span>Book Consultation with Dr. Panda</span>
                </button>
              ) : (
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-md transition-colors border border-royal-700"
                >
                  <Calendar className="w-4 h-4 text-gold-light" />
                  <span>Book Consultation with Dr. Panda</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
