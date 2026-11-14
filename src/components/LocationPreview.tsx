"use client";

import React, { useState } from "react";
import Link from "next/link";
import { clinicConfig } from "../clinic.config";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  ExternalLink,
  Calendar,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface LocationPreviewProps {
  onOpenBooking?: () => void;
}

export const LocationPreview: React.FC<LocationPreviewProps> = ({ onOpenBooking }) => {
  const [selectedLocationId, setSelectedLocationId] = useState<string>("saheed-nagar");

  const activeLoc =
    clinicConfig.locations.find((l) => l.id === selectedLocationId) ||
    clinicConfig.locations[0];

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span>Visit Satyabhama Dental Clinic</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
            Clinic Locations &amp; Interactive Map
          </h2>
          <div className="gold-accent-line-center w-24 mx-auto my-2" />
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Choose a location below to view exact address details, directions, contact numbers, and live Google Maps view.
          </p>

          {/* Interactive Location Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {clinicConfig.locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setSelectedLocationId(loc.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all flex items-center space-x-1.5 ${
                  selectedLocationId === loc.id
                    ? "bg-navy text-gold shadow-sm border border-navy"
                    : "bg-ivory text-charcoal hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{loc.name.split("(")[0].trim()}</span>
                {loc.isPrimary && (
                  <span className="ml-1 text-[9px] bg-gold/20 text-gold-light px-1.5 py-0.5 rounded uppercase">
                    Main
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Active Location Card + Map Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left: Detailed Address Card */}
          <div className="lg:col-span-5 bg-navy text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-navy-700 shadow-premium">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-navy-700">
                <span className="text-xs font-bold text-gold tracking-wider uppercase">
                  {activeLoc.statusBadge}
                </span>
                <span className="text-[11px] text-slate-300 font-mono">
                  {activeLoc.city}, Odisha
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
                  {activeLoc.name}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed font-semibold">
                  {activeLoc.addressLine1}
                </p>
                {activeLoc.addressLine2 && (
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {activeLoc.addressLine2}
                  </p>
                )}
                <p className="text-sm text-slate-300">
                  {activeLoc.city}, {activeLoc.state} – {activeLoc.pincode}
                </p>
                {activeLoc.landmark && (
                  <p className="text-xs text-gold-light mt-1.5">
                    Landmark: {activeLoc.landmark}
                  </p>
                )}
              </div>

              {/* Operating Hours */}
              <div className="bg-navy-700/80 rounded-lg p-4 space-y-2 border border-navy-600 text-xs">
                <div className="flex items-center space-x-2 text-gold font-semibold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Clinical Timings &amp; OPD</span>
                </div>
                {activeLoc.isPrimary ? (
                  <div className="space-y-1 text-slate-200">
                    <p className="flex justify-between">
                      <span>Morning OPD:</span>
                      <span className="font-semibold text-white">10:00 AM – 02:00 PM</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Evening OPD:</span>
                      <span className="font-semibold text-white">04:00 PM – 08:30 PM</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Doctor Consultations:</span>
                      <span className="font-semibold text-gold-light">9:30–10:30 AM | 6:00–8:00 PM</span>
                    </p>
                    <p className="text-amber-300 font-medium pt-1 border-t border-navy-600/80">
                      Closed: Wednesday &amp; Saturday
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1 text-slate-200">
                    <p className="text-slate-300">
                      Consultations and home visits are scheduled by prior phone appointment with Dr. N. B. Panda.
                    </p>
                    <p className="text-gold-light font-medium pt-1">
                      Direct coordination available via WhatsApp and clinic telephone.
                    </p>
                  </div>
                )}
              </div>

              {/* Phone Contacts */}
              <div className="space-y-2 text-xs">
                <p className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                  Verified Contact Numbers
                </p>
                <div className="space-y-1">
                  {activeLoc.phone.map((ph, idx) => (
                    <a
                      key={idx}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="flex items-center space-x-2 text-sm font-semibold text-white hover:text-gold transition-colors font-mono"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold" />
                      <span>{ph}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-navy-700/80 mt-6 flex flex-wrap gap-3">
              <a
                href={activeLoc.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 text-gold-light" />
              </a>

              {onOpenBooking ? (
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-dark text-navy text-xs font-bold px-4 py-2.5 rounded-md transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book at this Clinic</span>
                </button>
              ) : (
                <Link
                  href={`/book-appointment?location=${encodeURIComponent(activeLoc.name)}`}
                  className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-dark text-navy text-xs font-bold px-4 py-2.5 rounded-md transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book at this Clinic</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Interactive Google Map Embed */}
          <div className="lg:col-span-7 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shadow-premium min-h-[380px] relative">
            {activeLoc.mapEmbedUrl && (
              <iframe
                title={`${activeLoc.name} Google Map`}
                src={activeLoc.mapEmbedUrl}
                width="100%"
                height="100%"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-xs shadow-md z-10 flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5 text-royal" />
              <span className="font-bold text-navy">{activeLoc.name}</span>
            </div>
          </div>
        </div>

        {/* 3 All Clinic Location Cards Grid */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-navy uppercase tracking-wider">
            All 3 Clinic Locations &amp; Maps
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {clinicConfig.locations.map((loc) => (
              <div
                key={loc.id}
                onClick={() => setSelectedLocationId(loc.id)}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  selectedLocationId === loc.id
                    ? "bg-ivory border-gold shadow-md"
                    : "bg-white border-slate-200 hover:border-slate-300 shadow-sm"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                        loc.isPrimary
                          ? "bg-navy text-gold"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {loc.statusBadge}
                    </span>
                    <span className="text-[11px] font-mono text-royal font-semibold">
                      {loc.city}
                    </span>
                  </div>

                  <h5 className="font-serif font-bold text-navy text-base">{loc.name}</h5>

                  <p className="text-xs text-charcoal/80 leading-relaxed">
                    {loc.addressLine1}, {loc.addressLine2 ? `${loc.addressLine2}, ` : ""}{loc.city} – {loc.pincode}
                  </p>

                  <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                    <a
                      href={loc.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-royal font-semibold hover:underline inline-flex items-center space-x-1"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Google Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <span className="text-charcoal-muted text-[11px]">
                      {loc.phone[0]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
