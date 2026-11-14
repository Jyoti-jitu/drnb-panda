import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Satyabhama Dental Clinic Bhubaneswar",
  description: "Terms of service, provisional appointment conditions, and clinical medical disclaimer.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-royal hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-3 pb-6 border-b border-slate-200">
          <span className="text-xs font-semibold text-royal uppercase tracking-wider flex items-center space-x-1.5">
            <AlertCircle className="w-4 h-4 text-royal" />
            <span>Patient Notice &amp; Terms</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
            Terms &amp; Medical Disclaimer
          </h1>
          <p className="text-xs text-charcoal-muted">
            Last Updated: 2026 • Satyabhama Dental Clinic, Bhubaneswar
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-charcoal/90 leading-relaxed font-normal">
          <h2 className="text-lg font-serif font-bold text-navy">
            1. Nature of Online Appointment Requests
          </h2>
          <p>
            Submission of an online appointment request through this website generates a provisional reservation reference. <strong>An online submission is never guaranteed or confirmed until explicitly reviewed and confirmed by our clinic reception staff or clinical coordinator via phone or WhatsApp.</strong>
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            2. Medical &amp; Clinical Disclaimer
          </h2>
          <p>
            The information, articles, and treatment overviews presented on this website are provided for patient education and general awareness. They do not constitute formal medical diagnosis, prognosis, or guaranteed treatment outcomes. Definite clinical diagnosis requires physical in-person examination and radiographic imaging by Dr. N. B. Panda or a licensed dental surgeon.
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            3. Clinic Operating Schedule
          </h2>
          <p>
            Satyabhama Dental Clinic operates regular OPD hours in Saheed Nagar, Bhubaneswar. The clinic is officially <strong>closed on Wednesdays and Saturdays</strong> for scheduled sterilization cycles and clinic off-days.
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            4. Emergency Situations
          </h2>
          <p>
            For acute facial trauma, uncontrolled hemorrhage, or severe breathing difficulties resulting from dental space infections, patients should immediately report to the casualty department of a tertiary medical hospital.
          </p>
        </div>
      </div>
    </div>
  );
}
