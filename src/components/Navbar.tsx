"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinicConfig } from "../clinic.config";
import { Phone, Calendar, Menu, X, ChevronRight, Clock, MapPin } from "lucide-react";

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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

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
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/98 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2 sm:py-2.5"
            : "bg-white border-b border-slate-100 py-2.5 sm:py-3.5"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* ================= LEFT: CLINIC LOGO & TYPOGRAPHY ================= */}
            <Link
              href="/"
              className="flex items-center space-x-2 sm:space-x-3.5 group min-w-0 flex-shrink"
            >
              {/* Logo in light rounded container */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl border border-slate-200/90 bg-white p-0.5 sm:p-1 shadow-2xs flex items-center justify-center overflow-hidden flex-shrink-0 transition-transform duration-300 group-hover:scale-102">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image
                    src="/images/branding/satyabhama-dental-clinic-logo.png"
                    alt="Satyabhama Dental Clinic Official Logo"
                    fill
                    priority
                    sizes="(max-width: 640px) 40px, (max-width: 1024px) 48px, 56px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Typography Stack */}
              <div className="flex flex-col text-left justify-center min-w-0">
                <span className="font-serif font-bold text-navy text-[13px] sm:text-[16px] md:text-[18px] tracking-tight leading-[1.1] group-hover:text-royal transition-colors truncate">
                  SATYABHAMA DENTAL
                </span>
                <span className="font-serif font-bold text-navy text-[13px] sm:text-[16px] md:text-[18px] tracking-tight leading-[1.1] group-hover:text-royal transition-colors">
                  CLINIC
                </span>

                {/* Subtitle on mobile: compact, on tablet/desktop: expanded */}
                <div className="flex items-center space-x-1 mt-0.5 sm:mt-1 text-[8px] sm:text-[9.5px] md:text-[11px] font-semibold text-royal tracking-wider uppercase leading-none truncate">
                  <span className="truncate">ADVANCED DENTAL CARE</span>
                  <span className="w-1 h-1 bg-gold rounded-full flex-shrink-0 inline-block"></span>
                  <span className="text-charcoal-muted font-normal flex-shrink-0">SINCE 1989</span>
                </div>
              </div>
            </Link>

            {/* ================= CENTER: DESKTOP NAVIGATION LINKS ================= */}
            <nav className="hidden lg:flex items-center space-x-3 xl:space-x-6 px-2 flex-shrink-0">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-1.5 text-[13px] xl:text-[14px] transition-all text-center flex flex-col items-center justify-center ${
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

                    {/* Active Gold Line Underneath */}
                    {isActive && (
                      <span className="block w-6 h-[2.5px] bg-gold rounded-full mt-1" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* ================= RIGHT: DESKTOP ACTION BUTTONS ================= */}
            <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
              {/* Phone Pill Button (+91-7008896823) */}
              <a
                href="tel:+917008896823"
                className="border border-slate-200 hover:border-slate-300 rounded-xl px-3 py-1.5 bg-white flex items-center space-x-2 shadow-2xs hover:shadow-xs transition-all group"
                title="Direct Call & Appoint: +91-7008896823"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors flex-shrink-0">
                  <Phone className="w-3 h-3 transform -rotate-12 fill-current" />
                </div>
                <div className="flex flex-col text-left leading-tight font-mono">
                  <span className="text-[9px] text-slate-500 font-bold leading-none">+91</span>
                  <span className="text-xs font-bold text-navy tracking-tight leading-tight mt-0.5">
                    7008896823
                  </span>
                </div>
              </a>

              {/* Book Appointment Solid Button */}
              {onOpenBooking ? (
                <button
                  onClick={onOpenBooking}
                  className="bg-[#144772] hover:bg-[#0f375a] text-white rounded-xl px-4 py-2 flex items-center space-x-2 shadow-sm hover:shadow transition-all group border border-[#144772]"
                >
                  <Calendar className="w-3.5 h-3.5 text-gold-light group-hover:scale-110 transition-transform flex-shrink-0" />
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] font-bold tracking-normal leading-tight">Book</span>
                    <span className="text-[11px] font-bold tracking-normal leading-tight">Appointment</span>
                  </div>
                </button>
              ) : (
                <Link
                  href="/book-appointment"
                  className="bg-[#144772] hover:bg-[#0f375a] text-white rounded-xl px-4 py-2 flex items-center space-x-2 shadow-sm hover:shadow transition-all group border border-[#144772]"
                >
                  <Calendar className="w-3.5 h-3.5 text-gold-light group-hover:scale-110 transition-transform flex-shrink-0" />
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] font-bold tracking-normal leading-tight">Book</span>
                    <span className="text-[11px] font-bold tracking-normal leading-tight">Appointment</span>
                  </div>
                </Link>
              )}
            </div>

            {/* ================= MOBILE & TABLET CONTROLS (< 1024px) ================= */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 lg:hidden flex-shrink-0">
              {/* Quick Dial Button with Calling Icon (+91-7008896823) */}
              <a
                href="tel:+917008896823"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center shadow-2xs hover:bg-emerald-600 hover:text-white transition-all active:scale-95"
                aria-label="Direct Call to +91-7008896823"
                title="Call +91-7008896823"
              >
                <Phone className="w-4 h-4 fill-current transform -rotate-12" />
              </a>

              {/* Tablet/Medium Screen Only Quick Book Button */}
              <Link
                href="/book-appointment"
                className="hidden sm:inline-flex md:inline-flex bg-[#144772] hover:bg-[#0f375a] text-white text-xs font-bold px-3 py-2 rounded-lg items-center space-x-1.5 shadow-2xs"
              >
                <Calendar className="w-3.5 h-3.5 text-gold-light" />
                <span>Book Slot</span>
              </Link>

              {/* Hamburger Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-50 text-navy border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-navy" /> : <Menu className="w-5 h-5 text-navy" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE SLIDE-OUT DRAWER OVERLAY ================= */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Body */}
          <div className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[340px] bg-white shadow-2xl z-50 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-250">
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-ivory/50">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-lg border border-slate-200 bg-white p-0.5 overflow-hidden">
                  <Image
                    src="/images/branding/satyabhama-dental-clinic-logo.png"
                    alt="Logo"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif font-bold text-navy text-xs leading-none">
                    SATYABHAMA DENTAL
                  </p>
                  <p className="text-[10px] text-royal font-semibold mt-0.5">
                    Dr. N. B. Panda Clinic
                  </p>
                </div>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-charcoal-muted hover:text-navy hover:bg-slate-100 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="px-4 py-3 flex-grow space-y-1">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-2 py-1">
                Navigation
              </p>
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-royal/10 text-royal border-l-4 border-gold font-bold"
                        : "text-charcoal hover:bg-slate-50 hover:text-royal"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </Link>
                );
              })}

              {/* Direct Booking Link in Drawer */}
              <div className="pt-3">
                <Link
                  href="/book-appointment"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full bg-[#144772] hover:bg-[#0f375a] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-sm transition-all"
                >
                  <Calendar className="w-4 h-4 text-gold-light" />
                  <span>Book Appointment Online</span>
                </Link>
              </div>

              {/* Direct Call Button in Drawer */}
              <div className="pt-2">
                <a
                  href="tel:+917008896823"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4 fill-white transform -rotate-12" />
                  <span>Call: +91-7008896823</span>
                </a>
              </div>
            </div>

            {/* Drawer Footer Information */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2 text-[11px] text-charcoal-muted">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-royal flex-shrink-0 mt-0.5" />
                <span className="leading-tight">Plot B/6, Saheed Nagar, Bhubaneswar</span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="w-3.5 h-3.5 text-royal flex-shrink-0 mt-0.5" />
                <span className="leading-tight">10 AM–2 PM | 4 PM–8:30 PM (Closed Wed &amp; Sat)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
