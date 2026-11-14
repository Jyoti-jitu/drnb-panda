import React from "react";
import Image from "next/image";
import Link from "next/link";
import { clinicConfig } from "../../clinic.config";
import { ArrowRight, Eye, Sparkles } from "lucide-react";

export const FacilitiesPreview: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-ivory border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Modern Clinical Infrastructure</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
              Clinic Facilities &amp; Operatories
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Experience a clean, welcoming environment engineered for patient hygiene, comfort,
              and advanced clinical diagnostics at Saheed Nagar, Bhubaneswar.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              href="/facilities"
              className="inline-flex items-center space-x-2 text-xs font-bold text-royal hover:text-gold-dark uppercase tracking-wider transition-colors"
            >
              <span>Explore All Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Facilities Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Item 1: Modern Dental Operatory (Featured Large) */}
          <div className="md:col-span-2 relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-premium group">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/doctor/dr-n-b-panda-operatory.jpg"
                alt="Dr. N. B. Panda in advanced clinical operatory suite at Satyabhama Dental Clinic"
                fill
                sizes="(max-width: 768px) 100vw, 750px"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <span className="text-[11px] font-semibold tracking-wider text-gold-light uppercase bg-navy/60 px-2.5 py-0.5 rounded border border-gold/30">
                  Operatory Suite &amp; Dental Services
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold">
                  Clinical Operatory &amp; Diagnostic Center
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 max-w-lg">
                  Multi-position clinical dental chair, overhead surgical illuminator, digital radiographic display, and full spectrum of preventive &amp; surgical services.
                </p>
              </div>
            </div>
          </div>

          {/* Item 2: Reception & Waiting Lounge */}
          <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-premium group">
            <div className="relative aspect-[4/3] md:aspect-full md:h-full w-full min-h-[260px]">
              <Image
                src="/images/reception/clinic-reception.jpg"
                alt="Clinic reception and waiting area with receptionist desk and aquarium"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <span className="text-[11px] font-semibold tracking-wider text-gold-light uppercase bg-navy/60 px-2.5 py-0.5 rounded border border-gold/30">
                  Patient Comfort
                </span>
                <h3 className="text-lg font-serif font-bold">
                  Welcoming Reception &amp; Lounge
                </h3>
                <p className="text-xs text-slate-200">
                  Air-conditioned lounge with patient registration desk, seating, and calming freshwater aquarium.
                </p>
              </div>
            </div>
          </div>

          {/* Item 3: Consultation Room */}
          <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-premium group">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/doctor/dr-n-b-panda-consultation.jpg"
                alt="Dr. N. B. Panda in private dental consultation suite"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="text-[10px] font-semibold tracking-wider text-gold-light uppercase">
                  Diagnosis Suite
                </span>
                <h4 className="text-base font-serif font-bold">
                  Doctor Consultation Office
                </h4>
                <p className="text-[11px] text-slate-200">
                  Private one-on-one consultation and anatomical diagnostic review.
                </p>
              </div>
            </div>
          </div>

          {/* Item 4: Hallway & Team Doctors Board */}
          <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-premium group">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/clinic/satyabhama-clinic-entrance.jpg"
                alt="Entrance hallway with team of specialist doctors board at Satyabhama Dental Clinic"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="text-[10px] font-semibold tracking-wider text-gold-light uppercase">
                  Entrance &amp; Timing
                </span>
                <h4 className="text-base font-serif font-bold">
                  Team Doctors &amp; OPD Schedule
                </h4>
                <p className="text-[11px] text-slate-200">
                  Hallway entrance with verified clinical team and timings.
                </p>
              </div>
            </div>
          </div>

          {/* Item 5: Exterior Commercial Location */}
          <div className="relative rounded-xl overflow-hidden bg-white border border-slate-200 shadow-premium group">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/clinic/satyabhama-clinic-exterior.jpg"
                alt="Exterior view of Satyabhama Dental Clinic building in Saheed Nagar"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="text-[10px] font-semibold tracking-wider text-gold-light uppercase">
                  Saheed Nagar Location
                </span>
                <h4 className="text-base font-serif font-bold">
                  SATGATEWAY Center Entrance
                </h4>
                <p className="text-[11px] text-slate-200">
                  Convenient ground stairwell access with prominent clinic signage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
