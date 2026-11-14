import React from "react";
import { Metadata } from "next";
import { clinicConfig } from "../../../clinic.config";
import { AppointmentForm } from "@/components/AppointmentForm";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Mail,
  Navigation,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Appointments | Satyabhama Dental Clinic Bhubaneswar",
  description:
    "Contact Satyabhama Dental Clinic and Dr. N. B. Panda in Saheed Nagar, Bhubaneswar. Verified phone numbers, OPD consultation timings, WhatsApp link, and directions.",
};

export default function ContactPage() {
  const primaryLoc = clinicConfig.locations[0];

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-16 lg:py-20 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Saheed Nagar, Bhubaneswar</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Contact &amp; Clinic Directions
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We welcome your dental inquiries, appointment requests, and consultation visits.
              Connect directly with our clinic administration.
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
              {/* Primary Address Box */}
              <div className="bg-ivory rounded-xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
                <span className="text-[11px] font-semibold tracking-wider text-royal uppercase bg-royal/10 px-2.5 py-0.5 rounded">
                  Primary Clinical Location
                </span>
                <div>
                  <h2 className="text-xl font-serif font-bold text-navy">
                    {clinicConfig.clinicName}
                  </h2>
                  <p className="text-xs text-gold-dark font-medium">{clinicConfig.subName}</p>
                  <p className="text-xs text-charcoal-muted mt-1">
                    Led by {clinicConfig.doctor.name} ({clinicConfig.doctor.designation})
                  </p>
                </div>

                <div className="space-y-2 text-xs text-charcoal pt-2 border-t border-slate-200/80">
                  <div className="flex items-start space-x-2.5">
                    <MapPin className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy">Plot No. B/6, 1st Floor (SATGATEWAY Building)</p>
                      <p>Saheed Nagar, Bhubaneswar, Odisha – 751007</p>
                      <p className="text-charcoal-muted text-[11px] mt-0.5">
                        Landmark: Near Ganesh Mobile &amp; Commercial Corridor
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={primaryLoc.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-semibold text-royal hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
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
                  {clinicConfig.contact.phones.map((phone, idx) => (
                    <a
                      key={idx}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200/70"
                    >
                      <span className="font-semibold text-navy">{phone}</span>
                      <span className="text-xs text-royal font-medium">Call Reception</span>
                    </a>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(
                      "Hello Dr. N. B. Panda / Satyabhama Dental Clinic, I would like to inquire regarding appointment availability."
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
                    <span>Weekly OPD Schedule</span>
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
                        {slot.isOpen ? `${slot.morning} | ${slot.evening}` : "Closed (Sanitization / Off)"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200/80 text-[11px] text-charcoal-muted space-y-0.5">
                  <p><strong>Dr. N. B. Panda Consultations:</strong> 9:30 AM–10:30 AM | 6:00 PM–8:00 PM</p>
                  <p>Please arrive 10 minutes prior to your designated consultation slot.</p>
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

              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="h-[400px] w-full bg-slate-100 relative border-b border-slate-200">
        <iframe
          title="Satyabhama Dental Clinic Location Google Map"
          src="https://maps.google.com/maps?q=Plot+No.+B/6,+Saheed+Nagar,+Bhubaneswar,+Odisha+751007&t=&z=16&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
