import React, { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GalleryItem } from '../types';
import { ArchitecturalImage } from './ArchitecturalImage';
import { ScrollReveal } from './ScrollReveal';

interface ImageGalleryProps {
  items: GalleryItem[];
  showFilters?: boolean;
  maxItems?: number;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  items,
  showFilters = false,
  maxItems,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', ...Array.from(new Set(items.map((item) => item.category)))];

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const visibleItems = maxItems ? filtered.slice(0, maxItems) : filtered;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? visibleItems.length - 1 : prev - 1;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === visibleItems.length - 1 ? 0 : prev + 1;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="space-y-10">
      {showFilters && categories.length > 2 && (
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-6 border-b border-[#E8E3DA] pb-4"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs tracking-[0.14em] uppercase pb-2 -mb-[17px] border-b transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#252522] text-[#252522]'
                    : 'border-transparent text-[#252522]/55 hover:text-[#252522]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Asymmetric Editorial Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-7">
        {visibleItems.map((item, idx) => {
          const slot = idx % 6;
          let spanClass = 'md:col-span-6';
          let aspectClass = 'aspect-[16/10]';

          if (slot === 0) {
            spanClass = 'md:col-span-7';
            aspectClass = 'aspect-[16/10]';
          } else if (slot === 1) {
            spanClass = 'md:col-span-5';
            aspectClass = 'aspect-[4/5]';
          } else if (slot === 2) {
            spanClass = 'md:col-span-5';
            aspectClass = 'aspect-[4/3]';
          } else if (slot === 3) {
            spanClass = 'md:col-span-7';
            aspectClass = 'aspect-[16/10]';
          } else if (slot === 4) {
            spanClass = 'md:col-span-6';
            aspectClass = 'aspect-[4/5]';
          } else {
            spanClass = 'md:col-span-6';
            aspectClass = 'aspect-[4/5]';
          }

          return (
            <ScrollReveal key={item.id} delay={(idx % 3) * 0.06} className={spanClass}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full text-left overflow-hidden bg-[#E8E3DA] cursor-pointer focus-visible:outline-none"
                aria-label={`Open ${item.title} in full-screen viewer`}
              >
                <ArchitecturalImage
                  src={item.imageUrl}
                  alt={item.altText}
                  aspectClass={aspectClass}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-between p-6"
                >
                  <div>
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#E8E3DA]/85">
                      {item.category}
                    </p>
                    <p className="font-serif text-xl text-white mt-0.5">{item.title}</p>
                  </div>
                  <Expand className="w-4 h-4 text-white/90 shrink-0" />
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Fullscreen Architectural Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-[100] bg-[#161614]/96 text-[#F7F5F0] flex flex-col justify-between p-5 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A99B89] tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')}
                <span aria-hidden="true" className="mx-3">
                  ·
                </span>
                {activePhoto.category}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-11 h-11 border border-white/20 text-white hover:bg-white hover:text-[#252522] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Photograph */}
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-0 md:left-2 z-10 inline-flex items-center justify-center w-11 h-11 border border-white/20 bg-black/35 text-white hover:bg-white hover:text-[#252522] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={activePhoto.id}
                src={activePhoto.imageUrl}
                alt={activePhoto.altText}
                referrerPolicy="no-referrer"
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="max-h-[74vh] max-w-[82vw] object-contain"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-0 md:right-2 z-10 inline-flex items-center justify-center w-11 h-11 border border-white/20 bg-black/35 text-white hover:bg-white hover:text-[#252522] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-t border-white/15 pt-4">
              <div>
                <h3 className="font-serif text-2xl font-normal text-white">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-[#A99B89] mt-1">{activePhoto.altText}</p>
              </div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#A99B89]">
                LIKAH Design Studio Archive
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
