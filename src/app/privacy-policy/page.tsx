import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Satyabhama Dental Clinic Bhubaneswar",
  description: "Patient confidentiality and clinical data handling policy of Satyabhama Dental Clinic.",
};

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Clinical Confidentiality</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
            Patient Privacy Policy
          </h1>
          <p className="text-xs text-charcoal-muted">
            Last Updated: 2026 • Satyabhama Dental Clinic, Bhubaneswar
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-charcoal/90 leading-relaxed font-normal">
          <p>
            At Satyabhama Dental Clinic, led by Dr. N. B. Panda (Registration 69(A) UU), patient confidentiality and data integrity are central to our ethical medical practice. This policy describes how your information is collected, handled, and protected.
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            1. Information Collected for Appointment Scheduling
          </h2>
          <p>
            When you request a dental consultation through our platform or by telephone, we collect your full name, primary mobile number, email address (optional), requested appointment date, time, preferred clinical location, and any symptoms or clinical preferences you share.
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            2. Purpose of Information Use
          </h2>
          <p>
            Your information is strictly used for clinical care coordination: confirming appointment availability, notifying you of scheduling changes, preparing dental records for Dr. Panda and our multidisciplinary specialists, and maintaining healthcare continuity. We never sell, rent, or monetize patient data.
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            3. Clinical Data Security
          </h2>
          <p>
            All appointment records are stored within protected database environments protected by Row-Level Security (RLS) policies and encrypted transmissions. Access is restricted exclusively to authorized clinical administration staff.
          </p>

          <h2 className="text-lg font-serif font-bold text-navy pt-2">
            4. Inquiries
          </h2>
          <p>
            For questions regarding your clinical data or to update your contact preferences, contact our administration desk at Plot No. B/6, Saheed Nagar, Bhubaneswar, or call +91 9437014136.
          </p>
        </div>
      </div>
    </div>
  );
}
