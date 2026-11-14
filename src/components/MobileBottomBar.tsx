"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Calendar, MessageCircle, X } from "lucide-react";
import { clinicConfig } from "../clinic.config";
import { AppointmentModal } from "./AppointmentModal";

export const MobileBottomBar: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const directCall = "+917008896823";
  const displayCall = "+91-7008896823";

  return (
    <>
      {/* Appointment Modal Triggered from Bottom Bar */}
      <AppointmentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Sticky Mobile Bottom Navigation Bar (Visible only on mobile/tablet screens < 1024px) */}
      <aside
        aria-label="Mobile Emergency and Booking Actions"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-8px_25px_rgba(16,36,58,0.12)] pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2 px-3 sm:px-5"
      >
        {/* Subtle Gold Luxury Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/30 via-gold to-gold/30" />

        <div className="max-w-md mx-auto flex items-center justify-between gap-2.5">
          {/* 1. Direct Call & Appoint Button (+91-7008896823) */}
          <a
            href={`tel:${directCall}`}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl py-2 px-2.5 sm:px-3 flex items-center space-x-2.5 shadow-sm transition-all border border-emerald-700/80 group"
            aria-label={`Direct Call and Appoint at ${displayCall}`}
          >
            {/* Animated Calling Logo/Icon */}
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 relative">
              <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-25" />
              <Phone className="w-4 h-4 text-white transform -rotate-12 fill-white" />
            </div>

            <div className="flex flex-col text-left leading-tight min-w-0">
              <span className="text-[10px] font-bold text-emerald-100 uppercase tracking-wider truncate">
                Direct Call &amp; Appoint
              </span>
              <span className="text-xs sm:text-[13px] font-bold font-mono tracking-tight text-white whitespace-nowrap">
                {displayCall}
              </span>
            </div>
          </a>

          {/* 2. Direct Book Appointment Button */}
          <button
            onClick={() => setModalOpen(true)}
            className="flex-1 bg-[#144772] hover:bg-[#0f375a] active:scale-98 text-white rounded-xl py-2 px-2.5 sm:px-3 flex items-center space-x-2.5 shadow-sm transition-all border border-[#144772] group"
            aria-label="Open Online Appointment Booking"
          >
            <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform" />
            </div>

            <div className="flex flex-col text-left leading-tight min-w-0">
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider truncate">
                Online Booking
              </span>
              <span className="text-xs sm:text-[13px] font-bold tracking-tight text-white whitespace-nowrap">
                Book Slot
              </span>
            </div>
          </button>

          {/* 3. Direct WhatsApp Quick Consultation */}
          <a
            href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(
              "Hello Dr. N. B. Panda / Satyabhama Dental Clinic, I would like to inquire regarding a dental appointment."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white flex items-center justify-center shadow-sm flex-shrink-0 transition-transform"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
          </a>
        </div>
      </aside>
    </>
  );
};
