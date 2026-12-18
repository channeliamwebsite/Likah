import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CTA } from '../components/CTA';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';

export const ServicesPage: React.FC = () => {
  const { services, settings } = useStudioData();

  usePageSeo({
    title: 'Services & Expertise | LIKAH Design Studio',
    description:
      'Architecture, interior design, turnkey construction, landscaping, custom furniture design, and bespoke furnishings by LIKAH Design Studio in Kerala.',
    path: '/services',
    gaMeasurementId: settings.gaMeasurementId,
  });

  return (
    <PageTransition>
      <section className="pt-36 pb-20 md:pt-44 md:pb-24 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="max-w-3xl space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              Our Expertise
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[66px] font-light text-[#252522] leading-[1.04]">
              Integrated Design &amp; Build Disciplines
            </h1>
            <p className="text-base text-[#252522]/75 leading-relaxed max-w-2xl">
              From initial site planning and architectural form to structural execution,
              custom solid-teak furniture, and curated furnishings—every discipline is
              orchestrated seamlessly under one roof.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Alternating Editorial Service Chapters */}
      <section className="bg-[#FFFFFF] divide-y divide-[#E8E3DA] border-b border-[#E8E3DA]">
        {services.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div key={service.id} className="py-20 md:py-28">
              <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  <ScrollReveal
                    className={`lg:col-span-6 space-y-6 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B] tabular-nums">
                      Discipline {service.number || String(idx + 1).padStart(2, '0')}
                    </p>
                    <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522] leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#252522]/80 leading-relaxed">
                      {service.summary}
                    </p>
                    <p className="text-sm text-[#252522]/65 leading-relaxed">
                      {service.description}
                    </p>

                    {service.deliverables.length > 0 && (
                      <div className="pt-4 border-t border-[#E8E3DA] space-y-2">
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#A99B89]">
                          Key Scope
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#252522]/80">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-baseline gap-2.5">
                              <span
                                aria-hidden="true"
                                className="text-[#A58B6B] text-xs"
                              >
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4">
                      <Link
                        to={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#252522] border-b border-[#252522] pb-2 hover:text-[#A58B6B] hover:border-[#A58B6B] transition-colors"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal
                    delay={0.1}
                    className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <ArchitecturalImage
                      src={service.coverImage}
                      alt={service.title}
                      aspectClass="aspect-[4/3]"
                    />
                  </ScrollReveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Process */}
      <section className="py-24 md:py-32 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="max-w-2xl space-y-4 mb-16">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              How We Deliver
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522]">
              Seven Stages of Craft
            </h2>
          </ScrollReveal>
          <ProcessTimeline />
        </div>
      </section>

      <CTA />
    </PageTransition>
  );
};
