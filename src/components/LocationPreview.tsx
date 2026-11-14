import React from "react";
import Link from "next/link";
import { clinicConfig } from "../../clinic.config";
import { MapPin, Phone, Clock, Navigation, ExternalLink, Calendar, CheckCircle2, AlertCircle } from "lucide-react";

interface LocationPreviewProps {
  onOpenBooking?: () => void;
}

export const LocationPreview: React.FC<LocationPreviewProps> = ({ onOpenBooking }) => {
  const primaryLoc = clinicConfig.locations[0];

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold text-royal tracking-widest uppercase inline-flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span>Visit Satyabhama Dental Clinic</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy">
            Locations &amp; Clinical Hours
          </h2>
          <div className="gold-accent-line-center w-24 mx-auto my-2" />
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Conveniently situated in Saheed Nagar, Bhubaneswar with specialized consultation facilities.
          </p>
        </div>

        {/* Primary Location Card + Map Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left: Detailed Primary Address Card */}
          <div className="lg:col-span-5 bg-navy text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-navy-700 shadow-premium">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-navy-700">
                <span className="text-xs font-bold text-gold tracking-wider uppercase">
                  {primaryLoc.statusBadge}
                </span>
                <span className="text-[11px] text-slate-300 font-mono">Bhubaneswar</span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
                  {primaryLoc.name}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {primaryLoc.addressLine1}, {primaryLoc.addressLine2}
                </p>
                <p className="text-sm text-slate-300">
                  {primaryLoc.city}, {primaryLoc.state} – {primaryLoc.pincode}
                </p>
                {primaryLoc.landmark && (
                  <p className="text-xs text-gold-light mt-1">
                    Landmark: {primaryLoc.landmark}
                  </p>
                )}
              </div>

              {/* Operating Hours */}
              <div className="bg-navy-700/80 rounded-lg p-4 space-y-2 border border-navy-600 text-xs">
                <div className="flex items-center space-x-2 text-gold font-semibold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Clinical OPD Timings</span>
                </div>
                <div className="space-y-1 text-slate-200">
                  <p className="flex justify-between">
                    <span>Morning OPD:</span>
                    <span className="font-semibold text-white">10:00 AM – 02:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Evening OPD:</span>
                    <span className="font-semibold text-white">04:00 PM – 08:30 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Doctor Consultations:</span>
                    <span className="font-semibold text-gold-light">9:30 AM–10:30 AM | 6:00 PM–8:00 PM</span>
                  </p>
                  <p className="text-amber-300 font-medium pt-1 border-t border-navy-600/80">
                    Closed: Wednesday &amp; Saturday
                  </p>
                </div>
              </div>

              {/* Phone Contacts */}
              <div className="space-y-2 text-xs">
                <p className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                  Verified Contact Numbers
                </p>
                <div className="space-y-1">
                  {primaryLoc.phone.map((ph, idx) => (
                    <a
                      key={idx}
                      href={`tel:${ph.replace(/\s+/g, "")}`}
                      className="flex items-center space-x-2 text-sm font-semibold text-white hover:text-gold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold" />
                      <span>{ph}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-navy-700/80 mt-6 flex flex-wrap gap-3">
              <a
                href={primaryLoc.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs font-semibold px-4 py-2.5 rounded-md transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Google Directions</span>
                <ExternalLink className="w-3 h-3 text-gold-light" />
              </a>

              {onOpenBooking ? (
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-dark text-navy text-xs font-bold px-4 py-2.5 rounded-md transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book at Saheed Nagar</span>
                </button>
              ) : (
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center space-x-2 bg-gold hover:bg-gold-dark text-navy text-xs font-bold px-4 py-2.5 rounded-md transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book at Saheed Nagar</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Embedded Interactive Map */}
          <div className="lg:col-span-7 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shadow-premium min-h-[360px] relative">
            <iframe
              title="Satyabhama Dental Clinic Location Map"
              src="https://maps.google.com/maps?q=Plot+No.+B/6,+Saheed+Nagar,+Bhubaneswar,+Odisha+751007&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Secondary Locations (Accurately annotated as per Section 14) */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-navy uppercase tracking-wider">
            Additional Network Locations (Operational Status Transparently Annotated)
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clinicConfig.locations.slice(1).map((loc) => (
              <div
                key={loc.id}
                className="bg-ivory rounded-lg p-5 border border-slate-200 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-serif font-bold text-navy text-base">{loc.name}</h5>
                    <p className="text-xs text-charcoal/80">
                      {loc.addressLine1}, {loc.addressLine2}, {loc.city}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                    {loc.statusBadge}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/80">
                  <div className="flex items-center space-x-1.5 text-charcoal">
                    <Phone className="w-3.5 h-3.5 text-royal" />
                    <span>Inquiry: {loc.phone.join(", ")}</span>
                  </div>
                  <Link
                    href="/contact"
                    className="text-royal font-semibold hover:underline inline-flex items-center space-x-1"
                  >
                    <span>Check Availability</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
