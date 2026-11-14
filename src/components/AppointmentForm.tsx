"use client";

import React, { useState } from "react";
import { clinicConfig } from "../../clinic.config";
import { Appointment, AppointmentFormData } from "@/lib/types";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Stethoscope,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Copy,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

interface AppointmentFormProps {
  onSuccess?: (appointment: Appointment) => void;
  preselectedService?: string;
  preselectedLocation?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  onSuccess,
  preselectedService,
  preselectedLocation,
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientName: "",
    mobileNumber: "",
    email: "",
    preferredLocation: preselectedLocation || "Saheed Nagar, Bhubaneswar (Main Clinic)",
    appointmentDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    preferredTime: "10:30 AM",
    treatmentCategory: preselectedService || clinicConfig.services[0].title,
    additionalMessage: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const [copied, setCopied] = useState(false);

  const timeSlots = [
    "09:30 AM - Morning OPD",
    "10:00 AM - Morning OPD",
    "10:30 AM - Morning OPD",
    "11:00 AM - Morning OPD",
    "11:30 AM - Morning OPD",
    "12:00 PM - Morning OPD",
    "12:30 PM - Morning OPD",
    "01:00 PM - Morning OPD",
    "04:00 PM - Evening OPD",
    "04:30 PM - Evening OPD",
    "05:00 PM - Evening OPD",
    "05:30 PM - Evening OPD",
    "06:00 PM - Evening OPD",
    "06:30 PM - Evening OPD",
    "07:00 PM - Evening OPD",
    "07:30 PM - Evening OPD",
    "08:00 PM - Evening OPD",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // Basic sanity checks
    if (!formData.patientName.trim()) {
      setErrorMsg("Please enter the patient's full name.");
      setLoading(false);
      return;
    }
    if (!formData.mobileNumber.trim() || formData.mobileNumber.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit appointment request.");
      }

      setCreatedAppointment(data.appointment);
      if (onSuccess) {
        onSuccess(data.appointment);
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("An unexpected error occurred. Please call the clinic directly.");
      }
    } finally {
      setLoading(false);
    }
  };

  const copyReference = () => {
    if (createdAppointment) {
      navigator.clipboard.writeText(createdAppointment.referenceCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (createdAppointment) {
    const waText = `Hello Dr. N. B. Panda / Satyabhama Dental Clinic, I have submitted an appointment request for ${createdAppointment.patientName} (Ref: ${createdAppointment.referenceCode}) for ${createdAppointment.treatmentCategory} on ${createdAppointment.appointmentDate} at ${createdAppointment.preferredTime}. Please confirm availability.`;

    return (
      <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 clinic-card-shadow text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-50 border-2 border-emerald-400 rounded-full flex items-center justify-center mx-auto text-emerald-600">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-semibold tracking-wider text-gold-dark uppercase bg-gold/10 px-3 py-1 rounded-full">
            Request Logged in System
          </span>
          <h3 className="text-2xl font-serif font-bold text-navy">
            Appointment Request Submitted
          </h3>
          <p className="text-sm text-charcoal-muted max-w-lg mx-auto">
            Your appointment request has been safely recorded in our clinical database.
          </p>
        </div>

        {/* Reference Code Box */}
        <div className="bg-ivory border border-gold/40 rounded-lg p-5 max-w-md mx-auto space-y-3">
          <p className="text-xs text-charcoal-muted font-medium uppercase tracking-wider">
            Your Unique Clinical Reference Code
          </p>
          <div className="flex items-center justify-center space-x-3">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-navy tracking-wider">
              {createdAppointment.referenceCode}
            </span>
            <button
              onClick={copyReference}
              className="p-2 text-charcoal-muted hover:text-navy hover:bg-white rounded-md border border-slate-200 transition-colors"
              title="Copy Reference Code"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          {copied && <p className="text-xs text-emerald-700 font-medium">Copied to clipboard!</p>}

          <div className="text-left text-xs text-charcoal border-t border-slate-200/80 pt-3 space-y-1">
            <p><span className="font-semibold text-navy">Patient:</span> {createdAppointment.patientName}</p>
            <p><span className="font-semibold text-navy">Requested Date:</span> {createdAppointment.appointmentDate}</p>
            <p><span className="font-semibold text-navy">Preferred Time:</span> {createdAppointment.preferredTime}</p>
            <p><span className="font-semibold text-navy">Treatment:</span> {createdAppointment.treatmentCategory}</p>
            <p><span className="font-semibold text-navy">Location:</span> {createdAppointment.preferredLocation}</p>
          </div>
        </div>

        {/* Important Clinical Notice as requested in Section 13 */}
        <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-4 text-left text-xs text-amber-900 space-y-1 max-w-lg mx-auto">
          <div className="flex items-center space-x-1.5 font-bold text-amber-950">
            <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
            <span>Important Clinical Scheduling Notice</span>
          </div>
          <p className="leading-relaxed">
            A submitted appointment request is <strong>provisional</strong> until verified by our staff.
            Our clinic receptionist or clinical coordinator will contact you via phone or WhatsApp shortly to confirm your final consultation slot.
          </p>
        </div>

        {/* Actions: Instant WhatsApp Confirmation & Reset */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-lg font-semibold text-sm transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Notify Clinic on WhatsApp</span>
          </a>

          <button
            onClick={() => setCreatedAppointment(null)}
            className="w-full sm:w-auto text-xs text-charcoal-muted hover:text-navy px-4 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-md text-red-800 text-xs flex items-start space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Patient Name & Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
            Patient Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              required
              placeholder="e.g. Ramesh Chandra Das"
              value={formData.patientName}
              onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="tel"
              required
              placeholder="e.g. 98610XXXXX"
              value={formData.mobileNumber}
              onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all"
            />
          </div>
        </div>
      </div>

      {/* Email (Optional) & Location */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
            Email Address <span className="text-charcoal-muted text-[10px] font-normal">(Optional)</span>
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="email"
              placeholder="e.g. patient@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
            Preferred Clinic Location <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              value={formData.preferredLocation}
              onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all appearance-none"
            >
              <option value="Saheed Nagar, Bhubaneswar (Main Clinic)">
                Saheed Nagar, Bhubaneswar (Primary Centre)
              </option>
              <option value="Jayadev Vihar, Bhubaneswar (Home Visit / Consult)">
                Jayadev Vihar (Home Visit - Subject to Confirmation)
              </option>
              <option value="Panda Dental Clinic, Khordha">
                Panda Dental Clinic, Khordha (Status to be Confirmed)
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Treatment Category */}
      <div>
        <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
          Treatment Category <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <select
            value={formData.treatmentCategory}
            onChange={(e) => setFormData({ ...formData, treatmentCategory: e.target.value })}
            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all appearance-none"
          >
            {clinicConfig.services.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="General Consultation / Other Concern">
              General Consultation / Other Dental Concern
            </option>
          </select>
        </div>
      </div>

      {/* Date & Time Slot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
            Preferred Date <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              value={formData.appointmentDate}
              onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all"
            />
          </div>
          <p className="text-[10px] text-charcoal-muted mt-1">
            Note: Satyabhama Dental Clinic is closed on Wednesdays and Saturdays.
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
            Preferred Time Slot <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <select
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all appearance-none"
            >
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Additional Message / Symptoms */}
      <div>
        <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
          Specific Symptoms or Medical History <span className="text-charcoal-muted text-[10px] font-normal">(Optional)</span>
        </label>
        <div className="relative">
          <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <textarea
            rows={3}
            placeholder="Briefly describe your symptoms, pain duration, or dental preferences..."
            value={formData.additionalMessage}
            onChange={(e) => setFormData({ ...formData, additionalMessage: e.target.value })}
            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-sm text-charcoal focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-all resize-none"
          />
        </div>
      </div>

      {/* Consent & Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-royal hover:bg-royal-600 disabled:opacity-70 text-white font-semibold py-3 px-6 rounded-md shadow-sm hover:shadow transition-all flex items-center justify-center space-x-2 border border-royal-700"
        >
          {loading ? (
            <span className="inline-flex items-center space-x-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              <span>Recording Appointment Request...</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-2">
              <span>Submit Appointment Request</span>
              <ArrowRight className="w-4 h-4 text-gold-light" />
            </span>
          )}
        </button>
        <p className="text-[11px] text-charcoal-muted text-center mt-2">
          Your personal contact details are kept strictly confidential for clinical scheduling purposes only.
        </p>
      </div>
    </form>
  );
};
