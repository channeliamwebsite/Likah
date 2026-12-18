import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES, STUDIO_COPY } from '../data/likahSeedData';
import { ScrollReveal } from './ScrollReveal';

export const ProcessTimeline: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = PROCESS_STAGES[activeStage];

  return (
    <div className="space-y-14">
      {/* Desktop Horizontal Architectural Timeline */}
      <div className="hidden lg:block">
        {/* Progress Rail */}
        <div className="relative mb-10">
          <div className="h-px w-full bg-[#E8E3DA]" />
          <motion.div
            className="h-[1.5px] bg-[#A58B6B] absolute top-0 left-0 origin-left"
            initial={false}
            animate={{ scaleX: (activeStage + 1) / PROCESS_STAGES.length }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%' }}
          />
        </div>

        {/* Seven Stage Columns */}
        <div className="grid grid-cols-7 gap-4">
          {PROCESS_STAGES.map((stage, idx) => {
            const selected = idx === activeStage;
            const passed = idx <= activeStage;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveStage(idx)}
                onMouseEnter={() => setActiveStage(idx)}
                className="text-left group cursor-pointer pt-2 pb-6 transition-colors focus-visible:outline-none"
              >
                <span
                  className={`block font-serif text-3xl font-light tabular-nums transition-colors duration-200 ${
                    selected
                      ? 'text-[#252522]'
                      : passed
                        ? 'text-[#A58B6B]'
                        : 'text-[#A99B89]/65 group-hover:text-[#252522]'
                  }`}
                >
                  {stage.number}
                </span>
                <span
                  className={`mt-3 block text-sm leading-snug transition-colors duration-200 ${
                    selected
                      ? 'text-[#252522] font-medium'
                      : 'text-[#252522]/60 group-hover:text-[#252522]'
                  }`}
                >
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Editorial Readout */}
        <div className="mt-4 border-t border-[#E8E3DA] pt-10 min-h-[150px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 gap-10 items-baseline"
            >
              <div className="col-span-5">
                <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                  Stage {current.number} of 07
                </p>
                <h3 className="font-serif text-3xl text-[#252522] font-normal">
                  {current.title}
                </h3>
              </div>
              <div className="col-span-7 space-y-3">
                <p className="text-base text-[#252522] font-normal leading-relaxed">
                  {current.summary}
                </p>
                <p className="text-sm text-[#252522]/70 leading-relaxed max-w-2xl">
                  {current.detail}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Editorial Timeline */}
      <div className="lg:hidden divide-y divide-[#E8E3DA] border-y border-[#E8E3DA]">
        {PROCESS_STAGES.map((stage, idx) => (
          <ScrollReveal key={stage.number} delay={idx * 0.04} className="py-7">
            <div className="flex items-baseline gap-5">
              <span className="font-serif text-2xl text-[#A58B6B] tabular-nums shrink-0">
                {stage.number}
              </span>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-[#252522] font-normal">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#252522]/85 leading-relaxed">
                  {stage.summary}
                </p>
                <p className="text-xs text-[#252522]/65 leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Authentic LIKAH Quote */}
      <p className="font-serif italic text-xl md:text-2xl text-[#252522]/75 text-center pt-2">
        “{STUDIO_COPY.processQuote}”
      </p>
    </div>
  );
};
