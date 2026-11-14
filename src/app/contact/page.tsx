"use client";

import React, { useState } from "react";
import { clinicConfig } from "../../clinic.config";
import { AppointmentForm } from "@/components/AppointmentForm";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function ContactPage() {
  const [activeLocId, setActiveLocId] = useState<string>("saheed-nagar");

  const selectedLoc =
    clinicConfig.locations.find((l) => l.id === activeLocId) ||
    clinicConfig.locations[0];

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Bhubaneswar &amp; Khordha, Odisha</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Contact &amp; Clinic Directions
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We welcome your dental inquiries, appointment requests, and consultation visits.
              Find all verified clinic addresses, direct phone lines, and interactive Google Maps views.
            </p>
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Verified Contact Information & Timings */}
            <div className="lg:col-span-5 space-y-8">
              {/* 3 Location Selector Tabs */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-navy uppercase tracking-wider block">
                  Select Clinic Location:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {clinicConfig.locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setActiveLocId(loc.id)}
                      className={`p-2.5 rounded-lg text-xs font-bold text-center border transition-all ${
                        activeLocId === loc.id
                          ? "bg-navy text-gold border-navy shadow-sm"
                          : "bg-ivory text-charcoal hover:bg-slate-100 border-slate-200"
                      }`}
                    >
                      <span className="block leading-tight">{loc.name.split("(")[0].trim()}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Address Box */}
              <div className="bg-ivory rounded-xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-royal uppercase bg-royal/10 px-2.5 py-0.5 rounded">
                    {selectedLoc.statusBadge}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-semibold">
                    {selectedLoc.city}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-serif font-bold text-navy">
                    {selectedLoc.name}
                  </h2>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Dr. N. B. Panda &amp; Satyabhama Dental Care Team
                  </p>
                </div>

                <div className="space-y-2 text-xs text-charcoal pt-2 border-t border-slate-200/80">
                  <div className="flex items-start space-x-2.5">
                    <MapPin className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy">{selectedLoc.addressLine1}</p>
                      {selectedLoc.addressLine2 && <p>{selectedLoc.addressLine2}</p>}
                      <p>
                        {selectedLoc.city}, {selectedLoc.state} – {selectedLoc.pincode}
                      </p>
                      {selectedLoc.landmark && (
                        <p className="text-gold-dark font-medium text-[11px] mt-0.5">
                          Landmark: {selectedLoc.landmark}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={selectedLoc.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-semibold text-royal hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps App</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Verified Phone Numbers */}
              <div className="bg-white rounded-xl p-6 border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold text-navy uppercase tracking-wider flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-royal" />
                  <span>Verified Appointment Numbers</span>
                </h3>
                <div className="space-y-2 text-sm">
                  {selectedLoc.phone.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200/70"
                    >
                      <span className="font-semibold text-navy font-mono">{phone}</span>
                      <span className="text-xs text-royal font-medium">Call Reception</span>
                    </a>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(
                      `Hello Dr. N. B. Panda / Satyabhama Dental Clinic, I would like to inquire regarding appointments at ${selectedLoc.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-2.5 px-4 rounded-lg font-semibold text-xs transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Operating Hours Table */}
              <div className="bg-ivory rounded-xl p-6 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-navy uppercase tracking-wider flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-royal" />
                    <span>OPD Consultation Schedule</span>
                  </h3>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                    Closed Wed &amp; Sat
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {clinicConfig.timings.schedule.map((slot, sIdx) => (
                    <div
                      key={sIdx}
                      className={`flex items-center justify-between py-1.5 px-2 rounded ${
                        slot.isOpen ? "hover:bg-slate-50" : "bg-slate-100 text-charcoal-muted"
                      }`}
                    >
                      <span className="font-medium text-navy">{slot.day}</span>
                      <span className="text-[11px] font-mono">
                        {slot.isOpen ? `${slot.morning} | ${slot.evening}` : "Closed"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200/80 text-[11px] text-charcoal-muted space-y-0.5">
                  <p><strong>Dr. N. B. Panda Consultations:</strong> 9:30 AM–10:30 AM | 6:00 PM–8:00 PM</p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Appointment Form */}
            <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-8 border border-slate-200/90 shadow-premium">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <span className="text-[11px] font-semibold text-royal uppercase tracking-wider">
                  Online Booking System
                </span>
                <h3 className="text-xl font-serif font-bold text-navy mt-1">
                  Request an Appointment
                </h3>
                <p className="text-xs text-charcoal-muted mt-1">
                  Complete the form below to receive your immediate clinical reference code.
                </p>
              </div>

              <AppointmentForm preselectedLocation={selectedLoc.name} />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Interactive Google Map for Selected Location */}
      <section className="h-[450px] w-full bg-slate-100 relative border-b border-slate-200">
        {selectedLoc.mapEmbedUrl && (
          <iframe
            title={`${selectedLoc.name} Google Map`}
            src={selectedLoc.mapEmbedUrl}
            width="100%"
            height="100%"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
        <div className="absolute top-4 left-4 sm:left-8 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-200 text-xs shadow-lg z-10 flex items-center space-x-2.5">
          <MapPin className="w-4 h-4 text-royal flex-shrink-0" />
          <div>
            <span className="font-bold text-navy block text-xs sm:text-sm">{selectedLoc.name}</span>
            <span className="text-slate-500 text-[11px]">{selectedLoc.addressLine1}, {selectedLoc.city}</span>
          </div>
          <a
            href={selectedLoc.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 bg-royal text-white p-1.5 rounded-md hover:bg-royal-600 transition-colors"
            title="Open in Google Maps"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
