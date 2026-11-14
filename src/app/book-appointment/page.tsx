"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AppointmentForm } from "@/components/AppointmentForm";
import { clinicConfig } from "../../../clinic.config";
import { Appointment } from "@/lib/types";
import {
  Calendar,
  Search,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

function BookAppointmentContent() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || undefined;
  const preselectedLocation = searchParams.get("location") || undefined;

  const [lookupRef, setLookupRef] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<Appointment | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupRef.trim()) return;

    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(`/api/appointments/${encodeURIComponent(lookupRef.trim())}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "No appointment found for this reference code.");
      }
      setLookupResult(data.appointment);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setLookupError(err.message);
      } else {
        setLookupError("Failed to track appointment. Please check the reference code.");
      }
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="bg-navy text-white py-14 lg:py-18 border-b border-navy-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Satyabhama Dental Clinic</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Book Your Dental Consultation
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Schedule your clinical visit with Dr. N. B. Panda and our dental specialists in Bhubaneswar.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Reference Tracker */}
      <section className="py-16 lg:py-24 bg-ivory border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Booking Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-slate-200/90 shadow-premium">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <span className="text-xs font-semibold text-royal uppercase tracking-wider">
                  Patient Intake
                </span>
                <h2 className="text-2xl font-serif font-bold text-navy mt-1">
                  Provisional Appointment Request
                </h2>
                <p className="text-xs text-charcoal-muted mt-1">
                  Please complete the patient details below. All fields marked with * are required.
                </p>
              </div>

              <AppointmentForm
                preselectedService={preselectedService}
                preselectedLocation={preselectedLocation}
              />
            </div>

            {/* Right Column: Track Existing Appointment & Reception Direct Call */}
            <div className="lg:col-span-5 space-y-8">
              {/* Reference Status Tracker */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-premium space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-royal uppercase tracking-wider">
                    Already Requested?
                  </span>
                  <h3 className="text-lg font-serif font-bold text-navy">
                    Track Appointment Status
                  </h3>
                  <p className="text-xs text-charcoal-muted">
                    Enter your reference code (e.g. <span className="font-mono text-navy font-semibold">SBC-2026-9481</span>) to check clinical confirmation.
                  </p>
                </div>

                <form onSubmit={handleLookup} className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Enter SBC-2026-XXXX"
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm font-mono text-navy uppercase focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="w-full bg-navy hover:bg-navy-700 disabled:opacity-70 text-white font-semibold py-2.5 px-4 rounded-md text-xs flex items-center justify-center space-x-2 transition-colors"
                  >
                    {lookupLoading ? (
                      <span>Checking Status...</span>
                    ) : (
                      <>
                        <Search className="w-3.5 h-3.5 text-gold" />
                        <span>Check Appointment Status</span>
                      </>
                    )}
                  </button>
                </form>

                {lookupError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md text-xs text-red-800 flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{lookupError}</span>
                  </div>
                )}

                {lookupResult && (
                  <div className="p-4 bg-ivory rounded-lg border border-gold/40 space-y-2.5 text-xs animate-in fade-in duration-200">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <span className="font-mono font-bold text-navy text-sm">
                        {lookupResult.referenceCode}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          lookupResult.status === "Confirmed"
                            ? "bg-emerald-100 text-emerald-800"
                            : lookupResult.status === "Pending"
                            ? "bg-amber-100 text-amber-800"
                            : lookupResult.status === "Completed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-slate-100 text-slate-800"
                        }`}
                      >
                        {lookupResult.status}
                      </span>
                    </div>

                    <div className="space-y-1 text-charcoal">
                      <p><span className="font-semibold text-navy">Patient:</span> {lookupResult.patientName}</p>
                      <p><span className="font-semibold text-navy">Service:</span> {lookupResult.treatmentCategory}</p>
                      <p><span className="font-semibold text-navy">Date &amp; Time:</span> {lookupResult.appointmentDate} at {lookupResult.preferredTime}</p>
                      <p><span className="font-semibold text-navy">Location:</span> {lookupResult.preferredLocation}</p>
                      {lookupResult.adminNotes && (
                        <div className="pt-2 border-t border-slate-200 text-royal font-medium">
                          <span>Clinic Note: </span>
                          <span>{lookupResult.adminNotes}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct WhatsApp Consultation */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-premium space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-serif font-bold text-navy">
                      Instant WhatsApp Booking
                    </h4>
                    <p className="text-xs text-charcoal-muted">Direct line to clinic desk</p>
                  </div>
                </div>

                <p className="text-xs text-charcoal/80 leading-relaxed">
                  Prefer scheduling via WhatsApp? Send a pre-formatted consultation request directly to our reception coordinator.
                </p>

                <a
                  href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(
                    "Hello Dr. N. B. Panda / Satyabhama Dental Clinic, I would like to book a dental consultation."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-3 px-4 rounded-lg font-semibold text-xs transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Connect via WhatsApp</span>
                </a>
              </div>

              {/* Reception Hours */}
              <div className="bg-navy text-white rounded-2xl p-6 border border-navy-700 space-y-3 text-xs">
                <div className="flex items-center space-x-2 text-gold">
                  <Clock className="w-4 h-4" />
                  <span className="font-bold uppercase tracking-wider">Clinical Hours &amp; Notice</span>
                </div>
                <div className="space-y-1 text-slate-200">
                  <p>Morning OPD: 10:00 AM – 02:00 PM</p>
                  <p>Evening OPD: 04:00 PM – 08:30 PM</p>
                  <p className="text-gold-light font-semibold">Closed on Wednesday &amp; Saturday</p>
                </div>
                <p className="text-slate-400 text-[11px] pt-1 border-t border-navy-600">
                  Doctor consultations: 9:30 AM–10:30 AM and 6:00 PM–8:00 PM.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-xs text-charcoal-muted">
          Loading booking form...
        </div>
      }
    >
      <BookAppointmentContent />
    </Suspense>
  );
}
