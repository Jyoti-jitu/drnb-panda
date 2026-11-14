import React from "react";
import { clinicConfig } from "../../clinic.config";
import { Star, Quote, CheckCircle2 } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-ivory border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
            <span>Patient Trust &amp; Continuity</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
            Patient Experiences in Bhubaneswar
          </h2>
          <div className="gold-accent-line-center w-24 mx-auto my-2" />
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Honest reflections from patients treated at Satyabhama Dental Clinic across 35+ years of clinical service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicConfig.testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between clinic-card-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-gold/40" />
                </div>

                <p className="text-xs sm:text-sm text-charcoal/90 leading-relaxed italic">
                  &ldquo;{test.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 space-y-1">
                <div className="flex items-center space-x-1.5">
                  <p className="text-xs font-bold text-navy">{test.patientName}</p>
                  <CheckCircle2 className="w-3.5 h-3.5 text-royal" />
                </div>
                <p className="text-[11px] text-royal font-medium">{test.treatment}</p>
                <div className="flex items-center justify-between text-[10px] text-charcoal-muted pt-0.5">
                  <span>{test.location}</span>
                  <span>{test.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
