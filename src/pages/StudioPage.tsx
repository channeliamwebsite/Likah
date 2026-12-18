import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { CTA } from '../components/CTA';
import { STUDIO_COPY } from '../data/likahSeedData';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';

const AFTER_CARE_TIERS = [
  {
    name: 'Standard Care',
    scope: 'Scheduled post-handover inspections and essential finish maintenance for compact residential interiors.',
  },
  {
    name: 'Premium Care',
    scope: 'Comprehensive periodic joinery, hardware, electrical, and architectural finish upkeep for complete residences.',
  },
  {
    name: 'Luxury Care',
    scope: 'Dedicated annual stewardship covering bespoke timber pieces, natural stone care, lighting, and landscape health.',
  },
  {
    name: 'Ultra Luxury Care',
    scope: 'Priority concierge maintenance tailored to large-scale architectural estates and flagship commercial environments.',
  },
];

export const StudioPage: React.FC = () => {
  const { settings } = useStudioData();

  usePageSeo({
    title: 'The Studio | LIKAH Design Studio — Kerala',
    description:
      'Learn about LIKAH Design Studio—a multidisciplinary architecture, interior design, construction, landscaping, and bespoke furniture practice in Ernakulam, Kerala.',
    path: '/studio',
    gaMeasurementId: settings.gaMeasurementId,
  });

  return (
    <PageTransition>
      {/* Editorial Intro Header */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <ScrollReveal className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                About LIKAH Design Studio
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[68px] font-light text-[#252522] leading-[1.04]">
                An Experience Beyond a Space.
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="lg:col-span-5">
              <p className="text-base text-[#252522]/75 leading-relaxed">
                {STUDIO_COPY.aboutLead}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Full-Width Architectural Study */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal>
            <ArchitecturalImage
              src="/src/assets/likah/11-surumi-1-4593ac7.jpg"
              alt="LIKAH Design Studio tailored residential living space"
              aspectClass="aspect-[16/9] md:aspect-[21/10]"
              priority
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Who We Are & Why Choose LIKAH */}
      <section className="py-24 md:py-32 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                01 · Who We Are
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522] leading-tight">
                Artistry Grounded in Technical Precision
              </h2>
              <p className="text-base text-[#252522]/75 leading-relaxed">
                {STUDIO_COPY.teamExperience}
              </p>
              <p className="text-sm text-[#252522]/65 leading-relaxed">
                {STUDIO_COPY.whoWeAre}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-6">
              <ArchitecturalImage
                src="/src/assets/likah/08-surumi-35-baf27a2.jpg"
                alt="Bespoke fluted sage kitchen and teak joinery by LIKAH Design Studio"
                aspectClass="aspect-[4/3]"
              />
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ScrollReveal className="lg:col-span-5 order-2 lg:order-1">
              <ArchitecturalImage
                src="/src/assets/likah/05-surumi-14-da6126a.jpg"
                alt="Circular wood-framed lattice opening and marble dining by LIKAH Design Studio"
                aspectClass="aspect-[4/5]"
              />
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2 space-y-10">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                  02 · Philosophy
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522] leading-tight">
                  Free Thinking, Empathy &amp; Adaptability
                </h2>
                <p className="text-base text-[#252522]/75 leading-relaxed">
                  {STUDIO_COPY.approachPhilosophy}
                </p>
              </div>

              <div className="border-t border-[#E8E3DA] pt-8 space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                  03 · Why Choose LIKAH
                </p>
                <p className="text-base text-[#252522]/75 leading-relaxed">
                  {STUDIO_COPY.whyChooseLikah}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Seven-Stage Process */}
      <section className="py-24 md:py-32 bg-[#FFFFFF] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="max-w-2xl space-y-4 mb-16">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              Methodology
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522]">
              How We Work
            </h2>
          </ScrollReveal>
          <ProcessTimeline />
        </div>
      </section>

      {/* Authentic LIKAH After-Care Service */}
      <section className="py-24 md:py-32 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5 space-y-5">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Beyond Handover
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522] leading-tight">
                Dedicated After-Care Service
              </h2>
              <p className="text-sm text-[#252522]/75 leading-relaxed">
                {STUDIO_COPY.afterCare}
              </p>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 text-xs tracking-[0.16em] uppercase text-[#252522] border-b border-[#252522] pb-2 hover:text-[#A58B6B] hover:border-[#A58B6B] transition-colors"
                >
                  <span>Enquire About After-Care</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {AFTER_CARE_TIERS.map((tier, idx) => (
                <ScrollReveal
                  key={tier.name}
                  delay={idx * 0.06}
                  className="border-t border-[#E8E3DA] pt-6 space-y-3"
                >
                  <p className="text-xs text-[#A58B6B] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="font-serif text-2xl text-[#252522] font-normal">
                    {tier.name}
                  </h3>
                  <p className="text-sm text-[#252522]/70 leading-relaxed">
                    {tier.scope}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </PageTransition>
  );
};
