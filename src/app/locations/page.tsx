import React from "react";
import { Metadata } from "next";
import { clinicConfig } from "../../../clinic.config";
import Link from "next/link";
import { MapPin, Phone, Clock, Navigation, ExternalLink, Calendar, CheckCircle2, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Clinic Locations & Network | Satyabhama Dental Clinic Bhubaneswar & Khordha",
  description:
    "Clinic locations for Satyabhama Dental Clinic: Main centre at Saheed Nagar Bhubaneswar, Jayadev Vihar home visits, and Panda Dental Clinic Khordha.",
};

export default function LocationsPage() {
  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Locations &amp; Clinical Reach</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Clinic Locations &amp; Centres
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Find complete address details, contact numbers, and verified operational statuses for our main Bhubaneswar centre and consulting branches.
            </p>
          </div>
        </div>
      </section>

      {/* Locations Cards */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {clinicConfig.locations.map((loc, idx) => (
            <div
              key={loc.id}
              className={`p-6 sm:p-10 rounded-2xl border transition-all ${
                loc.isPrimary
                  ? "bg-ivory border-gold/60 shadow-premium"
                  : "bg-white border-slate-200/90 shadow-sm"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        loc.isPrimary
                          ? "bg-navy text-gold"
                          : "bg-amber-100 text-amber-800 border border-amber-300"
                      }`}
                    >
                      {loc.statusBadge}
                    </span>
                    {loc.isPrimary && (
                      <span className="text-xs font-semibold text-royal">
                        Primary Facility • Service Since 1989
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
                    {loc.name}
                  </h2>

                  <div className="space-y-1 text-sm text-charcoal/90">
                    <p className="font-semibold text-navy">{loc.addressLine1}</p>
                    {loc.addressLine2 && <p>{loc.addressLine2}</p>}
                    <p>
                      {loc.city}, {loc.state} – {loc.pincode}
                    </p>
                    {loc.landmark && (
                      <p className="text-xs text-gold-dark font-medium mt-1">
                        Landmark: {loc.landmark}
                      </p>
                    )}
                  </div>

                  {/* Operational Transparency Note */}
                  {!loc.isPrimary && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                      <span>
                        Note: Active clinic appointments at this location require prior direct phone confirmation with Dr. N. B. Panda&apos;s administration.
                      </span>
                    </div>
                  )}

                  {/* Contact Numbers */}
                  <div className="pt-2">
                    <p className="text-xs font-bold text-navy uppercase tracking-wider mb-2">
                      Direct Telephone Contacts:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {loc.phone.map((phone, pIdx) => (
                        <a
                          key={pIdx}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="inline-flex items-center space-x-2 px-3 py-2 rounded-md bg-white border border-slate-200 text-xs font-semibold text-navy hover:text-royal hover:border-slate-300 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-royal" />
                          <span>{phone}</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 flex flex-wrap gap-4">
                    {loc.googleMapsLink && (
                      <a
                        href={loc.googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-navy hover:bg-navy-700 text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5 text-gold" />
                        <span>Open Directions</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <Link
                      href={`/book-appointment?location=${encodeURIComponent(loc.name)}`}
                      className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5 text-gold-light" />
                      <span>Request Appointment Here</span>
                    </Link>
                  </div>
                </div>

                {/* Map View for this Clinic */}
                <div className="lg:col-span-5 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 aspect-[16/11] min-h-[300px] relative shadow-inner">
                  {loc.mapEmbedUrl ? (
                    <iframe
                      title={`${loc.name} Google Map View`}
                      src={loc.mapEmbedUrl}
                      width="100%"
                      height="100%"
                      className="absolute inset-0 w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-charcoal-muted space-y-2">
                      <MapPin className="w-8 h-8 text-royal" />
                      <p className="text-xs font-semibold text-navy">{loc.name}</p>
                      <p className="text-[11px] max-w-xs">{loc.addressLine1}, {loc.city}</p>
                    </div>
                  )}
                  <div className="absolute bottom-2 right-2 z-10">
                    <a
                      href={loc.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/95 hover:bg-white text-navy text-[10px] font-bold px-2.5 py-1 rounded shadow-md border border-slate-200 inline-flex items-center space-x-1 backdrop-blur-xs"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-2.5 h-2.5 text-royal" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
