import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Service } from '../types';
import { ArchitecturalImage } from './ArchitecturalImage';
import { ScrollReveal } from './ScrollReveal';

interface ServiceSectionProps {
  services: Service[];
  compact?: boolean;
}

export const ServiceSection: React.FC<ServiceSectionProps> = ({
  services,
  compact = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeService = services[activeIndex] || services[0];

  if (!activeService) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left: Editorial Index List */}
      <div className="lg:col-span-7 divide-y divide-[#E8E3DA] border-y border-[#E8E3DA]">
        {services.map((service, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={service.id}
              onMouseEnter={() => setActiveIndex(index)}
              className="group py-7 md:py-8 transition-colors"
            >
              <div className="flex items-start justify-between gap-6">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="text-left flex items-baseline gap-5 md:gap-8 flex-1 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`font-sans text-xs tracking-[0.14em] tabular-nums transition-colors ${
                      isActive ? 'text-[#A58B6B]' : 'text-[#A99B89]'
                    }`}
                  >
                    {service.number || String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="space-y-2 flex-1">
                    <h3
                      className={`font-serif text-2xl sm:text-3xl md:text-[34px] font-normal leading-tight transition-colors ${
                        isActive
                          ? 'text-[#252522]'
                          : 'text-[#252522]/65 group-hover:text-[#252522]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed max-w-xl transition-colors ${
                        isActive ? 'text-[#252522]/75' : 'text-[#252522]/55'
                      }`}
                    >
                      {service.summary}
                    </p>
                  </div>
                </button>

                <Link
                  to={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className={`mt-1 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#252522]'
                      : 'text-[#A99B89] group-hover:text-[#252522]'
                  }`}
                >
                  <span className="hidden sm:inline">Explore</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Mobile inline image preview for the expanded active discipline */}
              {isActive && (
                <div className="mt-6 lg:hidden pl-9 sm:pl-12 space-y-4">
                  <ArchitecturalImage
                    src={service.coverImage}
                    alt={service.title}
                    aspectClass="aspect-[16/10]"
                  />
                  {!compact && service.deliverables.length > 0 && (
                    <p className="text-xs text-[#252522]/65 leading-relaxed">
                      {service.deliverables.join(' · ')}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Sticky Architectural Photography Frame (Desktop) */}
      <ScrollReveal className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
        <div className="space-y-6">
          <div className="relative overflow-hidden bg-[#E8E3DA] aspect-[4/5]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <ArchitecturalImage
                  src={activeService.coverImage}
                  alt={activeService.title}
                  className="w-full h-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#E8E3DA]">
            <div className="pt-4 space-y-1">
              <p className="text-xs tracking-[0.14em] uppercase text-[#A58B6B]">
                Discipline {activeService.number}
              </p>
              <p className="font-serif text-xl text-[#252522]">{activeService.title}</p>
            </div>
            <Link
              to={`/services/${activeService.slug}`}
              className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#252522] hover:text-[#A58B6B] transition-colors whitespace-nowrap"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
