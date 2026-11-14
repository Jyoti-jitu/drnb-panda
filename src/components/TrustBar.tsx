import React from "react";
import { Award, ShieldCheck, CheckCircle2, Clock, MapPin } from "lucide-react";

export const TrustBar: React.FC = () => {
  const credentials = [
    {
      icon: Clock,
      title: "Serving Since 1989",
      subtitle: "35+ Years Dedicated Dental Care",
    },
    {
      icon: Award,
      title: "SCB Medical College Roots",
      subtitle: "Dental Wing, Cuttack Heritage",
    },
    {
      icon: ShieldCheck,
      title: "Regd. 69(A) UU & MIDA",
      subtitle: "Member, Indian Dental Association",
    },
    {
      icon: CheckCircle2,
      title: "Clinical Hospital Protocols",
      subtitle: "Multi-Tier Autoclave Sterilization",
    },
    {
      icon: MapPin,
      title: "Saheed Nagar, Bhubaneswar",
      subtitle: "Prime Central Healthcare Location",
    },
  ];

  return (
    <div className="bg-navy py-6 text-white border-y border-navy-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {credentials.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <div
                key={idx}
                className={`flex items-center space-x-3 border-l-2 border-gold/40 pl-3 py-1 ${
                  idx === 4 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <div className="p-2 rounded bg-white/5 text-gold flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-white tracking-wide leading-tight">
                    {cred.title}
                  </p>
                  <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                    {cred.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
