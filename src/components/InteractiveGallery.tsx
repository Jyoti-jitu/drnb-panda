"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

interface InteractiveGalleryProps {
  items: GalleryItem[];
  categories?: string[];
}

export const InteractiveGallery: React.FC<InteractiveGalleryProps> = ({
  items,
  categories = ["All", "Treatment Suites", "Consultation", "Patient Comfort", "Facility & Heritage"],
}) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedIdx(index);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const nextImage = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % filtered.length);
    }
  };

  const prevImage = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length);
    }
  };

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all ${
              activeCategory === cat
                ? "bg-navy text-gold shadow-sm border border-navy"
                : "bg-white text-charcoal hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => openLightbox(idx)}
            className="group relative bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer clinic-card-shadow"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-2.5 rounded-full bg-white/90 text-navy shadow-md transform scale-90 group-hover:scale-100 transition-transform">
                  <ZoomIn className="w-5 h-5" />
                </span>
              </div>
            </div>

            <div className="p-4 space-y-1">
              <span className="text-[10px] font-mono font-semibold text-royal uppercase tracking-wider">
                {item.category}
              </span>
              <h3 className="text-base font-serif font-bold text-navy group-hover:text-royal transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-charcoal-muted line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && filtered[selectedIdx] && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-50"
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-50"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-50"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
            <div className="relative w-full aspect-[16/11] max-h-[70vh] rounded-lg overflow-hidden bg-black/40">
              <Image
                src={filtered[selectedIdx].image}
                alt={filtered[selectedIdx].title}
                fill
                sizes="(max-width: 1200px) 100vw, 1000px"
                className="object-contain"
              />
            </div>

            <div className="mt-4 text-center text-white space-y-1 px-4">
              <span className="text-xs font-mono text-gold-light uppercase tracking-wider">
                {filtered[selectedIdx].category}
              </span>
              <h4 className="text-lg font-serif font-bold">
                {filtered[selectedIdx].title}
              </h4>
              <p className="text-xs text-slate-300 max-w-xl mx-auto">
                {filtered[selectedIdx].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
