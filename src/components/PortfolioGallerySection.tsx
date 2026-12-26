
"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type PortfolioCategory =
  | "Portraits"
  | "Personal Brand"
  | "Lifestyle"
  | "Events";

type PortfolioItem = {
  id: number;
  src: string;
  title: string;
  category: PortfolioCategory;
  setting: string;
  featured: boolean;
};

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: "/images/153_Captures client portrait session.jpg",
    title: "Signature Editorial Portrait",
    category: "Portraits",
    setting: "Studio Lighting • Johannesburg",
    featured: true,
  },
  {
    id: 2,
    src: "/images/portfolio-1.jpg",
    title: "Classic Studio Study",
    category: "Portraits",
    setting: "Controlled Key Light • Studio",
    featured: false,
  },
  {
    id: 3,
    src: "/images/portfolio-2.jpg",
    title: "Golden Hour Lifestyle",
    category: "Lifestyle",
    setting: "Natural Light • On-Location",
    featured: false,
  },
  {
    id: 4,
    src: "/images/portfolio-3.jpg",
    title: "Executive Brand Presence",
    category: "Personal Brand",
    setting: "Editorial Direction • Gauteng",
    featured: false,
  },
  {
    id: 5,
    src: "/images/portfolio-4.jpg",
    title: "Milestone Celebration",
    category: "Events",
    setting: "Documentary Coverage • Private Event",
    featured: false,
  },
];

const categories = [
  "All Work",
  "Portraits",
  "Personal Brand",
  "Lifestyle",
  "Events",
] as const;

type FilterCategory = (typeof categories)[number];

export default function PortfolioGallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>("All Work");

  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    null
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === "All Work") {
      return portfolioItems;
    }

    return portfolioItems.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const selectedItem =
    selectedIndex !== null
      ? filteredItems[selectedIndex]
      : null;

  // Lightbox keyboard navigation and scroll locking
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current + 1) % filteredItems.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + filteredItems.length) %
              filteredItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedIndex, filteredItems.length]);

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const showNextImage = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + 1) % filteredItems.length
    );
  };

  const showPreviousImage = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + filteredItems.length) %
          filteredItems.length
    );
  };

  return (
    <>
      <section className="w-full py-16 lg:py-24 px-6 bg-brand-black">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter Bar */}
          <div
            className="flex flex-wrap justify-center gap-3 mb-12"
            role="group"
            aria-label="Filter portfolio by category"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  aria-pressed={isActive}
                  className={`font-sans px-5 py-2.5 text-xs uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                    isActive
                      ? "bg-brand-gold text-brand-black font-semibold"
                      : "border border-brand-gold/30 text-brand-white/80 hover:border-brand-gold hover:text-brand-gold"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Editorial Portfolio Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            aria-live="polite"
          >
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    filteredItems.findIndex(
                      (photo) => photo.id === item.id
                    )
                  )
                }
                aria-label={`View full image: ${item.title}`}
                className={`group relative aspect-4/5 overflow-hidden rounded-sm border border-brand-gold/25 bg-brand-black cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold ${
                  activeCategory === "All Work" && item.featured
                    ? "lg:col-span-2"
                    : ""
                }`}
              >
                {/* Portfolio Image */}
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-brand-black/95 via-brand-black/30 to-transparent p-6 flex flex-col justify-end">
                  <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                    <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
                      {item.category}
                    </span>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                      {item.title}
                    </h3>

                    <span className="font-sans text-xs text-brand-white/70 mt-3 block">
                      {item.setting}
                    </span>

                    <span className="font-sans text-xs uppercase tracking-widest text-brand-gold mt-5 inline-block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Full Frame →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-brand-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio image viewer"
        >
          <div className="w-full max-w-6xl max-h-full flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="min-w-0">
                <p className="font-sans text-xs uppercase tracking-widest text-brand-gold">
                  {selectedItem.category}
                </p>

                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1 truncate">
                  {selectedItem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="shrink-0 w-11 h-11 flex items-center justify-center border border-brand-gold/30 text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors rounded-sm text-3xl cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-gold"
              >
                ×
              </button>
            </div>

            {/* Full Image Display */}
            <div className="relative w-full aspect-video bg-brand-black border border-brand-gold/20 overflow-hidden">
              <Image
                key={selectedItem.id}
                src={selectedItem.src}
                alt={selectedItem.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-contain"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-5 mt-5">
              <div className="text-center sm:text-left">
                <p className="font-sans text-sm text-brand-white/80">
                  {selectedItem.setting}
                </p>

                <p className="font-sans text-xs text-brand-white/50 mt-2">
                  © 153_Captures — Published with client consent.
                </p>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-5">
                <span
                  className="font-sans text-xs tracking-widest text-brand-gold tabular-nums"
                  aria-live="polite"
                >
                  {selectedIndex + 1} / {filteredItems.length}
                </span>

                <button
                  type="button"
                  onClick={showPreviousImage}
                  aria-label="Previous photograph"
                  className="w-11 h-11 flex items-center justify-center border border-brand-gold/30 text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-gold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={showNextImage}
                  aria-label="Next photograph"
                  className="w-11 h-11 flex items-center justify-center border border-brand-gold/30 text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors rounded-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-gold"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Keyboard Navigation Hint */}
            <p className="font-sans text-xs text-brand-white/40 text-center mt-5">
              Use ← and → to navigate · ESC to close
            </p>
          </div>
        </div>
      )}
    </>
  );
}
