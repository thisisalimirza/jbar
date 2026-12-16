"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "venue", label: "Venue" },
  { id: "events", label: "Events" },
  { id: "food", label: "Food" },
  { id: "drinks", label: "Drinks" },
  { id: "team", label: "Team" },
];

export default function GalleryView({ photos }: { photos: { src: string; alt: string; category: string }[] }) {
  const PHOTOS = photos;
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "all" ? PHOTOS : PHOTOS.filter((p) => p.category === filter);

  const prev = () => {
    if (lightbox === null) return;
    setLightbox((lightbox - 1 + filtered.length) % filtered.length);
  };
  const next = () => {
    if (lightbox === null) return;
    setLightbox((lightbox + 1) % filtered.length);
  };

  return (
    <>
      <div className="pt-32 pb-16 bg-[#111009] border-b border-[#2E2820]">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-3">
            J Bar at Colt
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl md:text-6xl font-light text-[#F5F0E8] mb-4"
          >
            Photo Gallery
          </h1>
          <p className="text-[#8A7E72]">
            Our story is just beginning. Follow us as we grow, connect, and bring
            people together.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-5 py-2 text-xs tracking-[0.15em] uppercase transition-all ${
                filter === f.id
                  ? "bg-[#C8973A] text-[#0A0908]"
                  : "border border-[#2E2820] text-[#8A7E72] hover:border-[#C8973A] hover:text-[#C8973A]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1">
          {filtered.map((photo, i) => (
            <button
              key={photo.src}
              onClick={() => setLightbox(i)}
              className="aspect-square relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#C8973A]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-[#0A0908]/0 group-hover:bg-[#0A0908]/30 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0908]/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-8 text-[#F5F0E8] hover:text-[#C8973A] transition-colors p-2"
            aria-label="Previous"
          >
            <ChevronLeft size={32} />
          </button>
          <div
            className="relative w-full max-w-4xl max-h-[85vh] mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={1200}
              height={800}
              className="object-contain w-full h-full max-h-[85vh]"
              unoptimized
            />
            <p className="mt-3 text-center text-sm text-[#8A7E72]">{filtered[lightbox].alt}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-8 text-[#F5F0E8] hover:text-[#C8973A] transition-colors p-2"
            aria-label="Next"
          >
            <ChevronRight size={32} />
          </button>
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-[#F5F0E8] hover:text-[#C8973A] transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-[#8A7E72]">
            {lightbox + 1} / {filtered.length}
          </p>
        </div>
      )}
    </>
  );
}
