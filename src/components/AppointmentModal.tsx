"use client";

import React, { useEffect } from "react";
import { AppointmentForm } from "./AppointmentForm";
import { X, Calendar } from "lucide-react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-900/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 z-10 border border-slate-200 animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold tracking-wider text-royal uppercase flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold" />
              <span>Satyabhama Dental Clinic</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy">
              Book a Dental Consultation
            </h2>
            <p className="text-xs text-charcoal-muted">
              Consult with Dr. N. B. Panda and our specialized clinical team in Bhubaneswar.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-charcoal-muted hover:text-navy hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="pt-4">
          <AppointmentForm preselectedService={preselectedService} />
        </div>
      </div>
    </div>
  );
};
