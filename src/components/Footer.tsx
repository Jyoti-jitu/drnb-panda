import React from "react";
import Link from "next/link";
import Image from "next/image";
import { clinicConfig } from "../clinic.config";
import { MapPin, Phone, MessageCircle, Clock, Shield, Award, CheckCircle2 } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-16 pb-12 border-t border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-navy-700/60">
          {/* Column 1: Clinic & Doctor Identity */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border border-gold/40 shadow-sm flex items-center justify-center overflow-hidden flex-shrink-0">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image
                    src="/images/branding/satyabhama-dental-clinic-logo.png"
                    alt="Satyabhama Dental Clinic Logo"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white tracking-wide">
                  SATYABHAMA DENTAL CLINIC
                </h3>
                <p className="text-xs text-gold font-medium tracking-wider uppercase">
                  Advanced Dental Care Centre
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Providing dedicated dental excellence, smile enhancement, and restorative oral
              healthcare in Bhubaneswar since 1989 under the senior leadership of Dr. N. B. Panda.
            </p>

            <div className="bg-navy-700/60 rounded-lg p-3 border border-navy-600 text-xs space-y-1.5">
              <div className="flex items-center space-x-2 text-gold-light font-medium">
                <Award className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Dr. Nagendra Behari Panda</span>
              </div>
              <p className="text-slate-300 pl-6">
                Dental Surgeon | Smile & Cosmetic Specialist
              </p>
              <p className="text-slate-400 pl-6 text-[11px]">
                BDS, MIDA | Regd. No. 69(A) UU | SCB Medical College Heritage
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gold tracking-wider uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>Quick Navigation</span>
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/about-doctor" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>About Dr. N. B. Panda</span>
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>Treatments & Services</span>
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>Clinic Facilities</span>
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>Photo Gallery</span>
                </Link>
              </li>
              <li>
                <Link href="/education" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>Patient Education Centre</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>Contact & Clinic Location</span>
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-gold transition-colors flex items-center space-x-1.5">
                  <span className="text-gold/60">›</span>
                  <span>All Clinic Locations</span>
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-slate-400 hover:text-white transition-colors flex items-center space-x-1.5 text-xs pt-1">
                  <Shield className="w-3.5 h-3.5 text-slate-400" />
                  <span>Clinical Staff Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialized Dental Treatments */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gold tracking-wider uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>Clinical Services</span>
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {clinicConfig.services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/treatments/${service.slug}`}
                    className="hover:text-gold transition-colors flex items-center space-x-1.5"
                  >
                    <span className="text-gold/60">›</span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/treatments"
                  className="text-xs text-gold hover:underline inline-flex items-center space-x-1 pt-1 font-medium"
                >
                  <span>View All 9 Dental Services</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location, Timings & Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gold tracking-wider uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span>Clinic Information</span>
            </h4>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Satyabhama Dental Clinic</p>
                  <p>Plot No. B/6, 1st Floor, SATGATEWAY Building,</p>
                  <p>Saheed Nagar, Bhubaneswar, Odisha – 751007</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">OPD Timings</p>
                  <p>Morning: 10:00 AM – 02:00 PM</p>
                  <p>Evening: 04:00 PM – 08:30 PM</p>
                  <p className="text-gold-light text-[11px] font-medium mt-0.5">
                    Closed: Wednesday & Saturday
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 pt-1">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 fill-emerald-400 transform -rotate-12" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gold-light uppercase font-bold tracking-wider">
                    Direct Call &amp; Appoint
                  </span>
                  <a
                    href="tel:+917008896823"
                    className="text-white hover:text-gold font-bold font-mono text-sm"
                  >
                    +91-7008896823
                  </a>
                  <span className="text-slate-400 text-[10px] mt-0.5">
                    Other lines: +91 9437014136 | +91 7978701436
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${clinicConfig.contact.whatsapp}?text=${encodeURIComponent(
                    "Hello Dr. N. B. Panda & Satyabhama Dental Clinic, I would like to inquire regarding a dental consultation."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-3.5 py-2 rounded-md font-medium text-xs transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Clinic Consultation</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Verified Certifications */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span>
              © 2026 Satyabhama Dental Clinic. All Rights Reserved. Regd. Ref: 69(A) UU.
            </span>
          </div>

          <div className="flex items-center space-x-6 text-slate-400">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-gold transition-colors">
              Terms & Patient Notice
            </Link>
            <span>•</span>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin Access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
