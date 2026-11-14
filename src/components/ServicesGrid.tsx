import React from "react";
import Link from "next/link";
import { clinicConfig } from "../../clinic.config";
import {
  ShieldCheck,
  Zap,
  Activity,
  Sparkles,
  AlignJustify,
  Target,
  Layers,
  Sun,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  Zap,
  Activity,
  Sparkles,
  AlignJustify,
  Target,
  Layers,
  Sun,
  Shield,
};

export const ServicesGrid: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span>Comprehensive Dental Treatments</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
            Specialized Clinical Services
          </h2>
          <div className="gold-accent-line-center w-24 mx-auto my-2" />
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            From preventive oral checkups and painless rotary root canals to precision smile makeovers
            and dental implants, Dr. N. B. Panda and our multidisciplinary team provide medically
            sound, ethical dental care in Bhubaneswar.
          </p>
        </div>

        {/* 9 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinicConfig.services.map((service, index) => {
            const Icon = iconMap[service.iconName] || ShieldCheck;
            return (
              <div
                key={service.id}
                className="bg-white rounded-xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between clinic-card-shadow relative overflow-hidden group hover:border-gold/60"
              >
                {/* Top Subtle Number & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-navy/5 text-royal flex items-center justify-center border border-navy/10 group-hover:bg-royal group-hover:text-gold transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-gold-dark bg-gold/10 px-2.5 py-1 rounded">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-navy group-hover:text-royal transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-xs text-royal font-medium mb-3">
                    {service.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>

                  {/* Highlights list */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 mb-6">
                    {service.benefits.slice(0, 2).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start space-x-2 text-xs text-charcoal-muted">
                        <CheckCircle2 className="w-3.5 h-3.5 text-royal flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Link */}
                <div className="pt-2">
                  <Link
                    href={`/treatments/${service.slug}`}
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold text-royal hover:text-gold-dark transition-colors group/link"
                  >
                    <span>View Treatment Details &amp; FAQs</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-14 bg-ivory rounded-xl p-6 sm:p-8 border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-serif font-bold text-navy">
              Unsure which dental procedure is best for your condition?
            </h4>
            <p className="text-xs sm:text-sm text-charcoal-muted">
              Schedule a clinical consultation with Dr. N. B. Panda for an in-depth oral assessment and personalized treatment plan.
            </p>
          </div>
          <Link
            href="/book-appointment"
            className="flex-shrink-0 bg-royal hover:bg-royal-600 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-md shadow-xs transition-colors"
          >
            Book Clinical Examination
          </Link>
        </div>
      </div>
    </section>
  );
};
