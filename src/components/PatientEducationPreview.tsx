import React from "react";
import Image from "next/image";
import Link from "next/link";
import { clinicConfig } from "../../clinic.config";
import { BookOpen, ArrowRight, Clock, ShieldCheck, HeartPulse } from "lucide-react";

export const PatientEducationPreview: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
              <HeartPulse className="w-3.5 h-3.5 text-gold" />
              <span>Patient Education Centre</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
              Evidence-Based Oral Health Guides
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Dr. N. B. Panda believes informed patients achieve the healthiest outcomes.
              Explore our clinical guides covering self-examination, preventive care, and oral hygiene.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              href="/education"
              className="inline-flex items-center space-x-2 text-xs font-bold text-royal hover:text-gold-dark uppercase tracking-wider transition-colors"
            >
              <span>Explore All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Featured Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Featured 1: Oral Cancer Screening Guide (Featured prominently from clinic poster) */}
          <div className="bg-ivory rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between clinic-card-shadow group">
            <div className="space-y-4">
              <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-white border border-slate-200">
                <Image
                  src="/images/education/oral-cancer-guide.jpg"
                  alt="Oral Cancer signs, symptoms, and self-examination chart from Satyabhama Dental Clinic"
                  fill
                  sizes="(max-width: 768px) 100vw, 550px"
                  className="object-contain p-2 group-hover:scale-102 transition-transform duration-300"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-xs text-charcoal-muted">
                  <span className="font-semibold text-royal uppercase tracking-wider">
                    Preventive Health
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>5 min read</span>
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-navy group-hover:text-royal transition-colors">
                  Oral Cancer Awareness, Warning Signs &amp; Self-Examination Guide
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                  Understand early clinical indicators including non-healing mouth ulcers, red or white mucosal patches, and follow our 8-step self-examination protocol.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/60 mt-4">
              <Link
                href="/education/oral-cancer-awareness-and-self-examination"
                className="inline-flex items-center space-x-2 text-xs font-bold text-royal hover:text-gold-dark transition-colors uppercase tracking-wider"
              >
                <span>Read Clinical Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Featured 2: Daily Oral Hygiene & Brushing Technique */}
          <div className="bg-ivory rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between clinic-card-shadow group">
            <div className="space-y-4">
              <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-white border border-slate-200">
                <Image
                  src="/images/education/dental-care-tips-frames.jpg"
                  alt="Clinical brushing techniques and dental care frames in Satyabhama Dental Clinic"
                  fill
                  sizes="(max-width: 768px) 100vw, 550px"
                  className="object-contain p-2 group-hover:scale-102 transition-transform duration-300"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-xs text-charcoal-muted">
                  <span className="font-semibold text-royal uppercase tracking-wider">
                    Oral Hygiene
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>4 min read</span>
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-navy group-hover:text-royal transition-colors">
                  The Clinical Guide to Correct Tooth Brushing &amp; Sensitivity Relief
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                  Learn the 45-degree Modified Bass brushing stroke, daily interdental flossing habits, and how to stop enamel abrasion before it triggers toothache.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200/60 mt-4">
              <Link
                href="/education/correct-brushing-techniques-for-life"
                className="inline-flex items-center space-x-2 text-xs font-bold text-royal hover:text-gold-dark transition-colors uppercase tracking-wider"
              >
                <span>Read Brushing Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
