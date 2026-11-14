import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { clinicConfig } from "../../../clinic.config";
import { HeartPulse, Clock, ArrowRight, User, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Patient Education Centre | Satyabhama Dental Clinic Bhubaneswar",
  description:
    "Evidence-based dental health guides by Dr. N. B. Panda. Learn about oral cancer self-examination, proper tooth brushing methods, tooth sensitivity treatment, and root canal therapy.",
};

export default function PatientEducationPage() {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <HeartPulse className="w-3.5 h-3.5" />
              <span>Evidence-Based Clinical Guidance</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Patient Education Centre
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Empowering patients with reliable dental knowledge, preventive protocols, and symptom recognition guides curated by Dr. N. B. Panda.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {clinicConfig.educationArticles.map((article) => (
              <div
                key={article.id}
                className="bg-ivory rounded-xl border border-slate-200 overflow-hidden shadow-sm clinic-card-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-white border-b border-slate-200">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-3 text-xs text-charcoal-muted">
                      <span className="font-semibold text-royal uppercase tracking-wider">
                        {article.category}
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <h2 className="text-xl font-serif font-bold text-navy hover:text-royal transition-colors">
                      <Link href={`/education/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-200/60 mt-4 flex items-center justify-between">
                  <span className="text-[11px] text-charcoal-muted flex items-center space-x-1">
                    <User className="w-3.5 h-3.5 text-royal" />
                    <span>Authored by {article.author}</span>
                  </span>

                  <Link
                    href={`/education/${article.slug}`}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-royal hover:text-gold-dark uppercase tracking-wider transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Clinical Disclaimer Box (Section 11 requirement) */}
          <div className="mt-16 bg-slate-50 border border-slate-200 rounded-xl p-6 text-xs text-charcoal-muted leading-relaxed">
            <p className="font-bold text-navy mb-1">Medical Review &amp; Educational Disclaimer:</p>
            <p>
              The articles and guidance published on this website are designed for educational and informational purposes only.
              They are not intended to substitute for individualized diagnostic evaluation or direct clinical dental consultation.
              If you are experiencing persistent pain, swelling, or lesions, please schedule a clinical appointment with Dr. N. B. Panda or an accredited dental surgeon.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
