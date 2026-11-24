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
                Your Dentist in Saheed Nagar, Bhubaneswar.
              </h1>
              <div className="gold-accent-line w-24" />
            </div>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-charcoal/90 leading-relaxed max-w-xl font-normal">
              Discover personalized dental care, smile enhancement and comprehensive oral healthcare
              at Satyabhama Dental Clinic, led by Dr. N. B. Panda and serving patients since 1989.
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
            <div className="relative w-full max-w-[560px]">
              {/* Subtle Champagne Gold Frame and Backdrop Accent */}
              <div className="absolute -inset-2 sm:-inset-3 rounded-2xl bg-gradient-to-tr from-gold/30 via-slate-100 to-royal/20 -z-10 blur-xs" />
              <div className="absolute inset-0 rounded-2xl border-2 border-gold/50 pointer-events-none transform translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 -z-10" />

              {/* Main Portrait Card */}
              <div className="relative bg-white p-2.5 sm:p-3.5 rounded-2xl shadow-premium border border-slate-200 overflow-hidden">
                {/* 1. Image Container with True 4:3 Natural Aspect Ratio (Matches 1024x769 original photo) */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shadow-inner group">
                  <Image
                    src={clinicConfig.doctor.primaryPhoto}
                    alt="Dr. N. B. Panda - Dental Surgeon and Smile Specialist at Satyabhama Dental Clinic"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-center filter contrast-[1.02] brightness-[1.01] transition-transform duration-700 group-hover:scale-102"
                  />

                  {/* Subtle Top-Right Verified Clinical Lead Pill */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 bg-navy/90 backdrop-blur-md text-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-full border border-gold/40 shadow-sm flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Senior Dental Surgeon</span>
                  </div>

                  {/* 35+ Years Experience Prestige Seal (Perfect placement inside photo, no clipping, luxury gold & navy) */}
                  <div className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 bg-navy/95 backdrop-blur-md text-white py-2 px-3 sm:py-2.5 sm:px-4 rounded-xl border border-gold/60 shadow-xl flex items-center space-x-3 transition-transform hover:scale-102">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gradient-to-br from-gold to-gold-dark text-navy flex flex-col items-center justify-center font-bold shadow-sm flex-shrink-0">
                      <span className="text-sm sm:text-base font-serif font-black leading-none">35+</span>
                      <span className="text-[7.5px] uppercase tracking-wider font-bold leading-none mt-0.5">Years</span>
                    </div>
                    <div className="text-left leading-tight">
                      <p className="text-xs sm:text-sm font-bold text-white tracking-wide">
                        Clinical Experience
                      </p>
                      <p className="text-[10px] sm:text-[11px] text-gold-light font-medium mt-0.5">
                        Serving Patients Since 1989
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Elegant Doctor Identity Caption Below Photo (Does NOT cover the image) */}
                <div className="pt-3 pb-0.5 px-1 sm:px-2 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="font-serif font-bold text-sm sm:text-base text-navy truncate">
                        Dr. Nagendra Behari Panda
                      </p>
                      <span className="hidden sm:inline-block text-[10px] font-mono text-royal bg-royal/10 px-1.5 py-0.5 rounded font-semibold flex-shrink-0">
                        Regd. 69(A) UU
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-royal font-medium truncate">
                      Dental Surgeon &amp; Smile Specialist • Satyabhama Dental Clinic
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-gold/15 text-gold-dark text-[10px] sm:text-[11px] font-bold rounded-full border border-gold/40">
                      <span>Since 1989</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
