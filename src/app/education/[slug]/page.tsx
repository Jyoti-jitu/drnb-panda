import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { absoluteUrl, createMetadata, articleTitles, relatedTreatments } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { clinicConfig } from "../../../../clinic.config";
import {
  Clock,
  User,
  ChevronRight,
  ArrowLeft,
  Calendar,
  AlertCircle,
  Share2,
  Bookmark,
  CheckCircle2,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return clinicConfig.educationArticles.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = clinicConfig.educationArticles.find((a) => a.slug === slug);
  if (!article) notFound();
  return {
    ...createMetadata(`/education/${slug}`, {
      title: articleTitles[slug] ?? article.title,
      description: article.summary,
      image: article.image,
      imageAlt: article.title,
    }, "article"),
    authors: [{ name: article.author, url: absoluteUrl("/about-doctor") }],
  };
}

export default async function EducationArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = clinicConfig.educationArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-white">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Patient Education", path: "/education" },
        { name: article.title, path: `/education/${slug}` },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": absoluteUrl(`/education/${slug}#article`),
        headline: article.title,
        description: article.summary,
        image: absoluteUrl(article.image),
        url: absoluteUrl(`/education/${slug}`),
        mainEntityOfPage: absoluteUrl(`/education/${slug}`),
        inLanguage: "en-IN",
        articleSection: article.category,
        author: { "@type": "Person", "@id": absoluteUrl("/#doctor"), name: article.author, url: absoluteUrl("/about-doctor") },
        publisher: { "@id": absoluteUrl("/#dentist") },
      }} />
      {/* Header */}
      <section className="bg-navy text-white py-12 lg:py-16 border-b border-navy-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-400 mb-6">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/education" className="hover:text-gold transition-colors">
              Patient Education
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gold-light truncate max-w-[200px] sm:max-w-xs">
              {article.title}
            </span>
          </nav>

          <div className="space-y-4">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase bg-gold/15 px-3 py-1 rounded-full border border-gold/30 inline-block">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2 border-t border-navy-700/80">
              <span className="flex items-center space-x-1.5">
                <User className="w-4 h-4 text-gold" />
                <Link href="/about-doctor" className="hover:text-gold underline">By {article.author}</Link>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-gold" />
                <span>{article.readTime}</span>
              </span>
              <span>•</span>
              <span className="text-slate-400">Satyabhama Dental Clinic, Bhubaneswar</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        {/* Featured Educational Image */}
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 shadow-premium bg-slate-50">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 800px"
            className="object-contain p-4"
          />
        </div>

        {/* Lead Summary */}
        <div className="bg-ivory border-l-4 border-l-gold border border-slate-200/80 p-5 rounded-r-lg">
          <p className="text-sm sm:text-base font-medium text-navy leading-relaxed">
            {article.summary}
          </p>
        </div>

        {/* Paragraphs */}
        <div className="space-y-6 text-sm sm:text-base text-charcoal/90 leading-relaxed font-normal">
          {article.content.map((paragraph, pIdx) => (
            <p key={pIdx}>{paragraph}</p>
          ))}
        </div>

        <section className="space-y-3 border-t border-slate-200 pt-6" aria-labelledby="related-care">
          <h2 id="related-care" className="text-xl font-serif font-bold text-navy">Related dental care in Bhubaneswar</h2>
          <ul className="space-y-2 text-sm text-royal">
            {clinicConfig.services.filter((service) => relatedTreatments[slug]?.includes(service.slug)).map((service) => (
              <li key={service.slug}><Link className="underline" href={`/treatments/${service.slug}`}>{service.title}</Link></li>
            ))}
          </ul>
        </section>

        <section className="space-y-3" aria-labelledby="further-reading">
          <h2 id="further-reading" className="text-lg font-serif font-bold text-navy">Further reading</h2>
          <ul className="space-y-2 text-sm text-royal">
            {article.sources.map((source) => (
              <li key={source.url}><a href={source.url} className="underline">{source.label}</a></li>
            ))}
          </ul>
        </section>

        {/* Clinical Disclaimer Callout */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-xs text-amber-900 space-y-2">
          <div className="flex items-center space-x-2 font-bold text-amber-950">
            <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
            <span>Important Medical Guidance Notice</span>
          </div>
          <p className="leading-relaxed">
            This guide is intended for informational and preventive awareness. It should never replace a physical examination, dental radiography, or definitive diagnosis by a licensed dental surgeon. If symptoms persist, seek professional clinical consultation immediately.
          </p>
        </div>

        {/* Author / Doctor Card & Consultation CTA */}
        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-xs font-semibold text-royal uppercase tracking-wider">
              Need Personal Guidance?
            </p>
            <h3 className="font-serif font-bold text-lg text-navy">
              Consult with Dr. N. B. Panda in Bhubaneswar
            </h3>
            <p className="text-xs text-charcoal-muted">
              Receive a complete clinical oral examination at our Saheed Nagar clinic.
            </p>
          </div>

          <Link
            href="/book-appointment"
            className="flex-shrink-0 inline-flex items-center space-x-2 bg-royal hover:bg-royal-600 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-md transition-colors"
          >
            <Calendar className="w-4 h-4 text-gold-light" />
            <span>Schedule Consultation</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/education"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-royal hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Educational Articles</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
