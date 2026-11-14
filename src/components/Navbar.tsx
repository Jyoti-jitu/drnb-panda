"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ToothLogo } from "./ToothLogo";
import { clinicConfig } from "../../clinic.config";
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
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Doctor", href: "/about-doctor" },
    { label: "Treatments", href: "/treatments" },
    { label: "Facilities", href: "/facilities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Patient Education", href: "/education" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top micro bar with address, hours, emergency contact */}
      <div className="bg-navy text-white/80 text-xs border-b border-navy-700/60 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 text-gold-light">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse inline-block"></span>
              <span className="font-medium tracking-wide">ESTABLISHED 1989 | 35+ YEARS CLINICAL PRACTICE</span>
            </span>
            <span className="flex items-center space-x-1 text-white/70">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span>Saheed Nagar, Bhubaneswar</span>
            </span>
            <span className="flex items-center space-x-1 text-white/70">
              <Clock className="w-3.5 h-3.5 text-gold" />
              <span>OPD: 10:00 AM – 2:00 PM | 4:00 PM – 8:30 PM (Closed Wed & Sat)</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href={`tel:${clinicConfig.contact.primaryPhone.replace(/\s+/g, "")}`}
              className="hover:text-gold transition-colors flex items-center space-x-1 text-white/90"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span className="font-medium">{clinicConfig.contact.primaryPhone}</span>
            </a>
            <span className="text-white/30">|</span>
            <Link
              href="/admin"
              className="text-xs text-white/50 hover:text-white transition-colors"
              title="Clinic Admin Portal"
            >
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3"
            : "bg-white border-b border-slate-100 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Clinic Brand & Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="p-1.5 rounded-lg bg-navy/5 border border-gold/30 group-hover:border-gold transition-colors flex items-center justify-center">
              <ToothLogo size={36} />
            </div>
            <div className="flex flex-col">
              <span className="text-navy font-serif font-bold text-lg sm:text-xl tracking-tight leading-none group-hover:text-royal transition-colors">
                SATYABHAMA DENTAL CLINIC
              </span>
              <span className="text-[11px] sm:text-xs text-royal font-medium tracking-wider uppercase mt-1 flex items-center space-x-1.5">
                <span>Advanced Dental Care Centre</span>
                <span className="w-1 h-1 rounded-full bg-gold"></span>
                <span className="text-charcoal-muted">Since 1989</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium tracking-normal transition-all rounded-md relative ${
                    isActive
                      ? "text-royal font-semibold"
                      : "text-charcoal hover:text-royal hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Direct Call & Book Appointment CTA */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${clinicConfig.contact.appointmentPhone.replace(/\s+/g, "")}`}
              className="hidden xl:flex items-center space-x-2 text-xs font-semibold text-charcoal hover:text-royal px-3 py-2 border border-slate-200 rounded-md hover:border-slate-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-royal" />
              <span>{clinicConfig.contact.appointmentPhone}</span>
            </a>

            {onOpenBooking ? (
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-md shadow-sm hover:shadow transition-all group border border-royal-700"
              >
                <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform" />
                <span>Book Appointment</span>
              </button>
            ) : (
              <Link
                href="/book-appointment"
                className="inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-md shadow-sm hover:shadow transition-all group border border-royal-700"
              >
                <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform" />
                <span>Book Appointment</span>
              </Link>
            )}
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            {onOpenBooking ? (
              <button
                onClick={onOpenBooking}
                className="bg-royal text-white text-xs font-medium px-3 py-1.5 rounded flex items-center space-x-1"
              >
                <Calendar className="w-3.5 h-3.5 text-gold-light" />
                <span>Book</span>
              </button>
            ) : (
              <Link
                href="/book-appointment"
                className="bg-royal text-white text-xs font-medium px-3 py-1.5 rounded flex items-center space-x-1"
              >
                <Calendar className="w-3.5 h-3.5 text-gold-light" />
                <span>Book</span>
              </Link>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal hover:text-royal hover:bg-slate-100 rounded-md focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="border-b border-slate-100 pb-2">
              <p className="text-xs text-charcoal-muted uppercase tracking-wider font-semibold">
                Menu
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
                    className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-slate-100 text-royal font-semibold"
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
                className="flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-semibold bg-royal/10 text-royal mt-2"
              >
                <span className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-royal" />
                  <span>Request Appointment</span>
                </span>
                <ChevronRight className="w-4 h-4 text-royal" />
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex items-center justify-between text-charcoal-muted">
                <span>Direct Appointments:</span>
                <a
                  href={`tel:${clinicConfig.contact.primaryPhone.replace(/\s+/g, "")}`}
                  className="font-semibold text-royal"
                >
                  {clinicConfig.contact.primaryPhone}
                </a>
              </div>
              <div className="flex items-center justify-between text-charcoal-muted">
                <span>Location:</span>
                <span className="text-charcoal">Saheed Nagar, Bhubaneswar</span>
              </div>
              <div className="flex items-center justify-between text-charcoal-muted">
                <span>Timings:</span>
                <span className="text-charcoal">10 AM – 2 PM | 4 PM – 8:30 PM</span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
