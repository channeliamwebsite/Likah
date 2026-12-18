import React, { useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProjectGrid } from '../components/ProjectGrid';
import { ImageGallery } from '../components/ImageGallery';
import { CTA } from '../components/CTA';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';
import { PROJECT_CATEGORIES } from '../types';

export const ProjectsPage: React.FC = () => {
  const { projects, gallery, settings } = useStudioData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  usePageSeo({
    title: 'Selected Projects | LIKAH Design Studio',
    description:
      'Explore architectural residences, bespoke interior design, heritage restorations, and custom joinery projects crafted in Kerala by LIKAH Design Studio.',
    path: '/projects',
    gaMeasurementId: settings.gaMeasurementId,
  });

  const filterTabs = ['All', ...PROJECT_CATEGORIES];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <PageTransition>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="max-w-3xl space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              Portfolio
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[66px] font-light text-[#252522] leading-[1.04]">
              Selected Works
            </h1>
            <p className="text-base text-[#252522]/70 leading-relaxed max-w-2xl">
              An archive of architectural residences, tailored interiors, and handcrafted
              joinery shaped around Kerala’s climate, materiality, and daily rituals.
            </p>
          </ScrollReveal>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#E8E3DA] pb-4"
          >
            {filterTabs.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs tracking-[0.14em] uppercase pb-3 -mb-[17px] border-b transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#252522] text-[#252522]'
                      : 'border-transparent text-[#252522]/55 hover:text-[#252522]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ProjectGrid projects={filteredProjects} asymmetric />
        </div>
      </section>

      {/* Complete Photographic Archive */}
      <section className="py-24 md:py-32 bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="space-y-4 mb-14 max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              Visual Index
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522]">
              Studio Photographic Archive
            </h2>
          </ScrollReveal>

          <ImageGallery items={gallery} showFilters />
        </div>
      </section>

      <CTA />
    </PageTransition>
  );
};
