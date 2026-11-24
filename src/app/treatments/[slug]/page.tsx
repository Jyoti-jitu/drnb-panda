import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { absoluteUrl, createMetadata, treatmentSEO, relatedTreatments } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { clinicConfig } from "../../../../clinic.config";
import { AppointmentForm } from "@/components/AppointmentForm";
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Phone,
  HelpCircle,
  Stethoscope,
  ArrowRight,
  ChevronRight,
  Clock,
  Activity,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return clinicConfig.services.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = clinicConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();
  return createMetadata(`/treatments/${slug}`, {
    ...treatmentSEO[slug],
    image: service.image,
    imageAlt: service.title,
  });
}

export default async function TreatmentDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = clinicConfig.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Treatments", path: "/treatments" },
        { name: service.title, path: `/treatments/${slug}` },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": absoluteUrl(`/treatments/${slug}#service`),
        name: service.title,
        description: service.shortDescription,
        url: absoluteUrl(`/treatments/${slug}`),
        image: absoluteUrl(service.image),
        serviceType: service.title,
        provider: { "@id": absoluteUrl("/#dentist") },
        areaServed: { "@type": "City", name: "Bhubaneswar" },
      }} />
      {/* Breadcrumb Header */}
      <section className="bg-navy text-white py-12 lg:py-16 border-b border-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-400 mb-4">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/treatments" className="hover:text-gold transition-colors">
              Treatments
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gold-light font-medium">{service.title}</span>
          </nav>

          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase flex items-center space-x-2">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{service.tagline}</span>
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              {treatmentSEO[slug].title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 pt-1 leading-relaxed">
              Performed by Dr. N. B. Panda (Dental Surgeon &amp; Smile Specialist) at Satyabhama Dental Clinic, Saheed Nagar, Bhubaneswar.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content & Procedures */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Clinical Description, Procedures & FAQs */}
            <div className="lg:col-span-7 space-y-10">
              {/* Image Preview */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 shadow-premium bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <p className="font-serif font-bold text-lg">{service.title}</p>
                  <p className="text-xs text-slate-300">Satyabhama Dental Clinic Operatory Suite</p>
                </div>
              </div>

              {/* Full Clinical Description */}
              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-bold text-navy">
                  Clinical Overview &amp; Treatment Approach
                </h2>
                <div className="gold-accent-line w-16" />
                <div className="space-y-4 text-sm sm:text-base text-charcoal/90 leading-relaxed font-normal">
                  {service.fullDescription.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Clinical Procedures Performed */}
              <div className="bg-ivory rounded-xl p-6 sm:p-8 border border-slate-200 space-y-4">
                <h3 className="text-base font-serif font-bold text-navy flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-royal" />
                  <span>Key Procedures Included</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {service.procedures.map((proc, pIdx) => (
                    <div
                      key={pIdx}
                      className="bg-white p-3 rounded-lg border border-slate-200/80 flex items-start space-x-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-royal flex-shrink-0 mt-0.5" />
                      <span className="font-medium text-navy">{proc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical Benefits */}
              <div className="space-y-4">
                <h3 className="text-xl font-serif font-bold text-navy">
                  Key Patient Benefits
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {service.benefits.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start space-x-2.5"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-charcoal leading-relaxed">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Indications */}
              <div className="space-y-3">
                <h3 className="text-lg font-serif font-bold text-navy">
                  When Should You Consider This Treatment?
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-charcoal">
                  {service.indications.map((ind, iIdx) => (
                    <li key={iIdx} className="flex items-start space-x-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <section className="space-y-3" aria-labelledby="related-guides">
                <h2 id="related-guides" className="text-lg font-serif font-bold text-navy">Plan your visit</h2>
                <p className="text-sm text-charcoal/90 leading-relaxed">
                  Meet <Link href="/about-doctor" className="text-royal underline">Dr. N. B. Panda and the dental team</Link>,
                  or check <Link href="/contact" className="text-royal underline">clinic hours and directions to Saheed Nagar</Link> before booking.
                  Treatment suitability, appointments and fees are discussed with the clinic.
                </p>
                <ul className="space-y-2 text-sm text-royal">
                  {clinicConfig.educationArticles.filter((article) => relatedTreatments[article.slug]?.includes(slug)).map((article) => (
                    <li key={article.slug}><Link className="underline" href={`/education/${article.slug}`}>{article.title}</Link></li>
                  ))}
                </ul>
              </section>

              {/* Frequently Asked Questions */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <h3 className="text-xl font-serif font-bold text-navy flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-gold-dark" />
                  <span>Frequently Asked Clinical Questions</span>
                </h3>
                <div className="space-y-3">
                  {service.faqs.map((faq, fIdx) => (
                    <div
                      key={fIdx}
                      className="bg-slate-50 rounded-lg p-5 border border-slate-200 space-y-2"
                    >
                      <p className="text-sm font-bold text-navy">{faq.question}</p>
                      <p className="text-xs text-charcoal-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Appointment Booking Box */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="bg-white rounded-xl p-6 sm:p-7 border border-slate-200 shadow-premium">
                <div className="mb-4 pb-3 border-b border-slate-100">
                  <span className="text-[11px] font-semibold text-royal uppercase tracking-wider block">
                    Direct Consultation
                  </span>
                  <h3 className="text-lg font-serif font-bold text-navy">
                    Schedule for {service.title}
                  </h3>
                  <p className="text-xs text-charcoal-muted mt-1">
                    Provisional booking with Dr. N. B. Panda in Bhubaneswar.
                  </p>
                </div>

                <AppointmentForm preselectedService={service.title} />
              </div>

              {/* Reception Helpline Box */}
              <div className="bg-navy text-white rounded-xl p-5 border border-navy-700 space-y-3 text-xs">
                <div className="flex items-center space-x-2 text-gold">
                  <Phone className="w-4 h-4" />
                  <span className="font-bold uppercase tracking-wider">Direct Dental Helpdesk</span>
                </div>
                <p className="text-slate-300">
                  Prefer discussing your symptoms directly before booking? Call our reception desk:
                </p>
                <div className="space-y-1 text-sm font-bold text-white">
                  <a
                    href={`tel:${clinicConfig.contact.primaryPhone.replace(/\s+/g, "")}`}
                    className="block hover:text-gold transition-colors"
                  >
                    {clinicConfig.contact.primaryPhone}
                  </a>
                  <a
                    href={`tel:${clinicConfig.contact.appointmentPhone.replace(/\s+/g, "")}`}
                    className="block text-slate-300 hover:text-gold text-xs transition-colors"
                  >
                    Alt: {clinicConfig.contact.appointmentPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
