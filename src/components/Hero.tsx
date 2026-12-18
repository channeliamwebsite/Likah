import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { HERO_MEDIA } from '../data/likahSeedData';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const opacityContent = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] min-h-[680px] max-h-[1080px] w-full overflow-hidden bg-[#252522] flex items-end"
    >
      {/* Full-bleed genuine LIKAH photograph with gentle scale entrance & scroll parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: yImage }}
        initial={prefersReducedMotion ? undefined : { scale: 1.09, opacity: 0.7 }}
        animate={prefersReducedMotion ? undefined : { scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured dual contrast scrim ensuring WCAG AA readability top & bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/75"
        />
      </motion.div>

      {/* Editorial Hero Content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: opacityContent }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pb-16 md:pb-24 pt-32"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs tracking-[0.22em] uppercase text-[#E8E3DA] mb-6"
          >
            Architecture · Interiors · Turnkey Build · Kerala
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-white font-light tracking-[-0.015em] leading-[1.04] text-[clamp(2.75rem,6vw,5.4rem)]"
          >
            Spaces That Tell Your Story.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base md:text-lg text-[#F7F5F0]/88 font-light leading-relaxed max-w-xl"
          >
            Architecture and interiors thoughtfully crafted around the way you live.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#F7F5F0] text-[#252522] text-xs tracking-[0.16em] uppercase hover:bg-[#A58B6B] hover:text-white transition-colors duration-200 whitespace-nowrap"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/70 text-white text-xs tracking-[0.16em] uppercase hover:bg-white hover:text-[#252522] transition-colors duration-200 whitespace-nowrap"
            >
              <span>Start a Project</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#studio-intro"
        aria-label="Scroll to Studio Introduction"
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.85 }}
        className="hidden md:flex flex-col items-center gap-3 absolute right-10 lg:right-14 bottom-12 z-10 text-white/75 hover:text-white transition-colors"
      >
        <span className="text-[10px] tracking-[0.24em] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
};
