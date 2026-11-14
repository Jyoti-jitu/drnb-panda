import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { clinicConfig } from "../../../clinic.config";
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
  Calendar,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dental Treatments & Services Bhubaneswar | Satyabhama Dental Clinic",
  description:
    "Comprehensive dental treatments in Saheed Nagar, Bhubaneswar by Dr. N. B. Panda. Root canals, smile design, implants, fixed orthodontics, laser dentistry, and prosthodontics.",
};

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

export default function TreatmentsPage() {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span>Clinical Excellence Since 1989</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Dental Treatments &amp; Clinical Services
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore our full spectrum of specialized general, cosmetic, restorative, and surgical
              dental procedures performed with precision clinical protocols in Bhubaneswar.
            </p>
          </div>
        </div>
      </section>

      {/* Treatments List */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {clinicConfig.services.map((service, idx) => {
              const Icon = iconMap[service.iconName] || ShieldCheck;
              const isEven = idx % 2 === 1;

              return (
                <div
                  key={service.id}
                  id={service.slug}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 rounded-2xl border border-slate-200/90 shadow-sm transition-all hover:border-gold/50 ${
                    isEven ? "bg-ivory" : "bg-white"
                  }`}
                >
                  {/* Visual / Image */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    } relative rounded-xl overflow-hidden border border-slate-200 shadow-md aspect-[16/11] bg-slate-100`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 450px"
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-navy/90 text-gold-light text-xs font-mono font-bold px-3 py-1 rounded border border-gold/30">
                      Service 0{idx + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"} space-y-4`}>
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-lg bg-royal/10 text-royal">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-royal uppercase tracking-wider">
                        {service.tagline}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
                      {service.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {service.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start space-x-2 text-xs text-charcoal-muted">
                          <CheckCircle2 className="w-3.5 h-3.5 text-royal flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex flex-wrap gap-4 items-center">
                      <Link
                        href={`/treatments/${service.slug}`}
                        className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-md transition-colors"
                      >
                        <span>View Treatment Details &amp; FAQs</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <Link
                        href={`/book-appointment?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center space-x-2 text-xs font-semibold text-navy hover:text-royal px-4 py-2.5 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                      >
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        <span>Book for {service.title}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
