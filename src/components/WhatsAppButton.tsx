"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { clinicConfig } from "../../clinic.config";

export const WhatsAppButton: React.FC = () => {
  const message = encodeURIComponent(
    "Hello Dr. N. B. Panda / Satyabhama Dental Clinic, I would like to inquire regarding dental consultation and treatment appointments."
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center group">
      <a
        href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center space-x-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1"
        aria-label="Chat with Satyabhama Dental Clinic on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="text-xs font-semibold tracking-wide hidden sm:inline-block">
          Chat with Clinic
        </span>
      </a>
    </div>
  );
};
