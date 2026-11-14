"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinicConfig } from "../clinic.config";
import { Phone, Calendar, Menu, X, ChevronRight } from "lucide-react";

interface NavbarProps {
  onOpenBooking?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/", isMultiLine: false },
    { label: "About Doctor", href: "/about-doctor", isMultiLine: true, line1: "About", line2: "Doctor" },
    { label: "Treatments", href: "/treatments", isMultiLine: false },
    { label: "Facilities", href: "/facilities", isMultiLine: false },
    { label: "Gallery", href: "/gallery", isMultiLine: false },
    { label: "Patient Education", href: "/education", isMultiLine: true, line1: "Patient", line2: "Education" },
    { label: "Contact", href: "/contact", isMultiLine: false },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/98 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5 sm:py-3"
          : "bg-white border-b border-slate-100 py-3 sm:py-4"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* ================= LEFT: OFFICIAL CLINIC LOGO & TYPOGRAPHY ================= */}
          <Link href="/" className="flex items-center space-x-3.5 group flex-shrink-0">
            {/* Logo in light rounded container matching screenshot */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl border border-slate-200/90 bg-white p-1 shadow-2xs flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-102">
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <Image
                  src="/images/branding/satyabhama-dental-clinic-logo.png"
                  alt="Satyabhama Dental Clinic Official Logo"
                  fill
                  priority
                  sizes="(max-width: 768px) 48px, 56px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Typography Stack */}
            <div className="flex flex-col text-left justify-center">
              <span className="font-serif font-bold text-navy text-[15px] sm:text-[17px] xl:text-[18px] tracking-tight leading-[1.1] group-hover:text-royal transition-colors">
                SATYABHAMA DENTAL
              </span>
              <span className="font-serif font-bold text-navy text-[15px] sm:text-[17px] xl:text-[18px] tracking-tight leading-[1.1] group-hover:text-royal transition-colors">
                CLINIC
              </span>

              {/* Subtitle & Since 1989 Badge */}
              <div className="flex items-center space-x-1.5 mt-1 text-[9px] sm:text-[10px] xl:text-[11px] font-semibold text-royal tracking-wider uppercase leading-none">
                <span className="whitespace-nowrap">ADVANCED DENTAL CARE CENTRE</span>
                <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0 inline-block"></span>
                <span className="text-charcoal-muted font-normal whitespace-nowrap">SINCE 1989</span>
              </div>
            </div>
          </Link>

          {/* ================= CENTER: NAVIGATION LINKS ================= */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-7 px-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[13px] xl:text-[14px] transition-all text-center flex flex-col items-center justify-center ${
                    isActive
                      ? "text-royal font-semibold"
                      : "text-charcoal/90 hover:text-royal font-medium"
                  }`}
                >
                  {link.isMultiLine ? (
                    <span className="leading-tight inline-block text-center">
                      <span className="block">{link.line1}</span>
                      <span className="block">{link.line2}</span>
                    </span>
                  ) : (
                    <span className="whitespace-nowrap">{link.label}</span>
                  )}

                  {/* Active Gold Line Underneath (Matching screenshot) */}
                  {isActive && (
                    <span className="block w-7 h-[2.5px] bg-gold rounded-full mt-1.5" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ================= RIGHT: PHONE PILL & BOOK APPOINTMENT CTA ================= */}
          <div className="hidden sm:flex items-center space-x-3.5 flex-shrink-0">
            {/* Phone Pill Button */}
            <a
              href={`tel:${clinicConfig.contact.appointmentPhone.replace(/\s+/g, "")}`}
              className="border border-slate-200 hover:border-slate-300 rounded-xl px-3.5 py-2 bg-white flex items-center space-x-2.5 shadow-2xs hover:shadow-xs transition-all group"
              title="Call Satyabhama Dental Clinic"
            >
              <div className="w-7 h-7 rounded-full bg-royal/10 text-royal flex items-center justify-center group-hover:bg-royal group-hover:text-white transition-colors flex-shrink-0">
                <Phone className="w-3.5 h-3.5 transform -rotate-12" />
              </div>
              <div className="flex flex-col text-left leading-tight font-mono">
                <span className="text-[10px] text-slate-500 font-bold leading-none">+91</span>
                <span className="text-xs sm:text-[13px] font-bold text-navy tracking-tight leading-tight mt-0.5">
                  7978701436
                </span>
              </div>
            </a>

            {/* Book Appointment Solid Navy Button */}
            {onOpenBooking ? (
              <button
                onClick={onOpenBooking}
                className="bg-[#144772] hover:bg-[#0f375a] text-white rounded-xl px-4 sm:px-5 py-2.5 flex items-center space-x-2.5 shadow-sm hover:shadow transition-all group border border-[#144772]"
              >
                <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform flex-shrink-0" />
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[12px] sm:text-[13px] font-bold tracking-normal leading-tight">
                    Book
                  </span>
                  <span className="text-[12px] sm:text-[13px] font-bold tracking-normal leading-tight">
                    Appointment
                  </span>
                </div>
              </button>
            ) : (
              <Link
                href="/book-appointment"
                className="bg-[#144772] hover:bg-[#0f375a] text-white rounded-xl px-4 sm:px-5 py-2.5 flex items-center space-x-2.5 shadow-sm hover:shadow transition-all group border border-[#144772]"
              >
                <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform flex-shrink-0" />
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[12px] sm:text-[13px] font-bold tracking-normal leading-tight">
                    Book
                  </span>
                  <span className="text-[12px] sm:text-[13px] font-bold tracking-normal leading-tight">
                    Appointment
                  </span>
                </div>
              </Link>
            )}
          </div>

          {/* ================= MOBILE: COMPACT MENU TRIGGER ================= */}
          <div className="flex items-center space-x-2 lg:hidden">
            <a
              href={`tel:${clinicConfig.contact.appointmentPhone.replace(/\s+/g, "")}`}
              className="p-2 border border-slate-200 rounded-lg text-royal bg-white"
              aria-label="Call clinic"
            >
              <Phone className="w-4 h-4" />
            </a>

            <Link
              href="/book-appointment"
              className="bg-[#144772] text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-gold-light" />
              <span>Book</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-navy hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE DROPDOWN DRAWER ================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200 shadow-lg">
          <div className="border-b border-slate-100 pb-2">
            <p className="text-[11px] text-charcoal-muted uppercase tracking-wider font-semibold">
              Clinic Navigation
            </p>
          </div>
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-100 text-royal font-semibold border-l-4 border-gold"
                      : "text-charcoal hover:bg-slate-50 hover:text-royal"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              );
            })}
            <Link
              href="/book-appointment"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-bold bg-[#144772] text-white mt-2"
            >
              <span className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gold-light" />
                <span>Book Appointment Online</span>
              </span>
              <ChevronRight className="w-4 h-4 text-gold-light" />
            </Link>
          </nav>

          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex items-center justify-between text-charcoal-muted">
              <span>Direct Appointments:</span>
              <a
                href={`tel:${clinicConfig.contact.appointmentPhone.replace(/\s+/g, "")}`}
                className="font-semibold text-royal font-mono"
              >
                +91 7978701436
              </a>
            </div>
            <div className="flex items-center justify-between text-charcoal-muted">
              <span>Location:</span>
              <span className="text-charcoal font-medium">Saheed Nagar, Bhubaneswar</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
