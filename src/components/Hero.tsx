"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { clinicConfig } from "../../clinic.config";
import { Calendar, ArrowRight, ShieldCheck, Award, Stethoscope } from "lucide-react";

interface HeroProps {
  onOpenBooking?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative bg-gradient-to-b from-ivory/60 via-white to-white overflow-hidden py-12 lg:py-20 border-b border-slate-100">
      {/* Subtle architectural background texture accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 pointer-events-none -skew-x-6 origin-top-right" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE: 50% Editorial Content */}
          <div className="lg:col-span-6 space-y-8">
            {/* Small Eyebrow */}
            <div className="inline-flex items-center space-x-2 bg-white px-3.5 py-1.5 rounded-full border border-gold/40 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="text-xs font-semibold tracking-wider text-royal uppercase">
                ESTABLISHED 1989 | ADVANCED DENTAL CARE
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[52px] font-serif font-bold text-navy tracking-tight leading-[1.15]">
                Healthy Smiles Begin With Experienced Dental Care.
              </h1>
              <div className="gold-accent-line w-24" />
            </div>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-charcoal/90 leading-relaxed max-w-xl font-normal">
              Discover personalized dental care, smile enhancement and comprehensive oral healthcare
              at Satyabhama Dental Clinic, led by Dr. N. B. Panda in Bhubaneswar.
            </p>

            {/* Doctor Introduction Card */}
            <div className="p-4 sm:p-5 bg-white rounded-lg border-l-4 border-l-gold border border-slate-200/90 shadow-xs space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-gold-dark font-semibold">
                  Principal Dental Practitioner
                </p>
                <span className="text-[11px] font-mono text-royal bg-royal/10 px-2 py-0.5 rounded">
                  Regd. 69(A) UU
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy">
                DR. N. B. PANDA
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-royal">
                Dental Surgeon &nbsp;|&nbsp; Smile &amp; Cosmetic Dental Specialist
              </p>
              <p className="text-xs text-charcoal-muted pt-1">
                BDS, MIDA • SCB Medical College Heritage • 35+ Years Clinical Practice
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              {onOpenBooking ? (
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center space-x-2.5 bg-royal hover:bg-royal-600 text-white font-semibold text-sm px-6 py-3.5 rounded-md shadow-sm hover:shadow-md transition-all group border border-royal-700"
                >
                  <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform" />
                  <span>BOOK AN APPOINTMENT</span>
                </button>
              ) : (
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center space-x-2.5 bg-royal hover:bg-royal-600 text-white font-semibold text-sm px-6 py-3.5 rounded-md shadow-sm hover:shadow-md transition-all group border border-royal-700"
                >
                  <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform" />
                  <span>BOOK AN APPOINTMENT</span>
                </Link>
              )}

              <Link
                href="/treatments"
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-navy font-semibold text-sm px-6 py-3.5 rounded-md border border-slate-300 hover:border-slate-400 transition-all group"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-4 h-4 text-royal group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Three Factual Trust Indicators */}
            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start space-x-2.5">
                <div className="p-1.5 rounded bg-gold/15 text-gold-dark mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy">Since 1989</p>
                  <p className="text-[11px] text-charcoal-muted leading-tight">
                    Providing Dental Care Since 1989
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="p-1.5 rounded bg-royal/10 text-royal mt-0.5">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy">Dental Consultation</p>
                  <p className="text-[11px] text-charcoal-muted leading-tight">
                    Careful diagnosis &amp; treatment roadmaps
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <div className="p-1.5 rounded bg-tealAccent/60 text-navy mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy">Comprehensive Care</p>
                  <p className="text-[11px] text-charcoal-muted leading-tight">
                    Comprehensive Dental Services
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Large Authentic Portrait of Dr. N. B. Panda */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px]">
              {/* Subtle Champagne Gold Frame and Backdrop Accent */}
              <div className="absolute -inset-1.5 sm:-inset-3 rounded-2xl bg-gradient-to-tr from-gold/30 via-slate-100 to-royal/20 -z-10 blur-xs" />
              <div className="absolute inset-0 rounded-xl border-2 border-gold/60 pointer-events-none transform translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 -z-10" />

              {/* Main Portrait Card */}
              <div className="relative bg-white p-2.5 sm:p-3 rounded-xl shadow-premium border border-slate-200 overflow-hidden group">
                <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-slate-100">
                  <Image
                    src={clinicConfig.doctor.primaryPhoto}
                    alt="Dr. N. B. Panda - Dental Surgeon and Smile Specialist at Satyabhama Dental Clinic"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover object-top filter contrast-[1.02] brightness-[1.01] transition-transform duration-700 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />

                  {/* Elegant Typography Badge Overlay */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 bg-navy/90 backdrop-blur-md p-3 sm:p-4 rounded-lg border border-gold/40 text-white shadow-lg">
                    <div className="flex items-center justify-between text-[11px] sm:text-xs text-gold-light pb-1 border-b border-navy-700">
                      <span className="font-semibold tracking-wider uppercase truncate">
                        Satyabhama Dental Clinic
                      </span>
                      <span className="text-[10px] sm:text-[11px] text-slate-300 font-mono flex-shrink-0 ml-2">Bhubaneswar</span>
                    </div>
                    <div className="pt-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-serif font-bold text-base sm:text-lg text-white truncate">
                          Dr. Nagendra Behari Panda
                        </p>
                        <p className="text-[11px] sm:text-xs text-slate-300 truncate">
                          BDS, MIDA • Dental Surgeon &amp; Cosmetic Specialist
                        </p>
                      </div>
                      <div className="hidden sm:block text-right flex-shrink-0">
                        <span className="inline-block px-2.5 py-1 bg-gold/20 text-gold-light text-[11px] font-semibold rounded border border-gold/40">
                          Est. 1989
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Clinical Excellence Floating Pill */}
              <div className="absolute -bottom-4 left-3 sm:-left-6 sm:-bottom-5 bg-white py-2 px-3 sm:py-2.5 sm:px-4 rounded-lg shadow-float border border-slate-200 flex items-center space-x-2.5 sm:space-x-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-royal text-gold flex items-center justify-center font-bold text-xs sm:text-sm flex-shrink-0">
                  35+
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-navy leading-tight">Years Clinical Practice</p>
                  <p className="text-[10px] sm:text-[11px] text-charcoal-muted">Serving Bhubaneswar Since 1989</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
