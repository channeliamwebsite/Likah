import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProjectGrid } from '../components/ProjectGrid';
import { ServiceSection } from '../components/ServiceSection';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { ImageGallery } from '../components/ImageGallery';
import { CTA } from '../components/CTA';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageTransition } from '../components/PageTransition';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';
import { STUDIO_COPY, HERO_MEDIA } from '../data/likahSeedData';
import { formatEditorialDate } from '../utils/validation';

export const HomePage: React.FC = () => {
  const { projects, services, gallery, journal, testimonials, settings } = useStudioData();

  usePageSeo({
    title: 'LIKAH Design Studio — Architecture & Interior Design in Kerala',
    description:
      'Spaces That Tell Your Story. Multidisciplinary architecture, interior design, turnkey construction, landscaping, and bespoke furnishings studio in Kerala.',
    path: '/',
    gaMeasurementId: settings.gaMeasurementId,
  });

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);
  const featuredGallery = gallery.filter((g) => g.featured);
  const displayGallery = featuredGallery.length > 0 ? featuredGallery.slice(0, 6) : gallery.slice(0, 6);

  return (
    <PageTransition>
      {/* SECTION 01: CINEMATIC HERO */}
      <Hero />

      {/* SECTION 02: STUDIO INTRODUCTION */}
      <section
        id="studio-intro"
        className="py-24 md:py-36 bg-[#F7F5F0] border-b border-[#E8E3DA]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Editorial Heading */}
            <ScrollReveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                The Studio
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-light text-[#252522] leading-[1.06]">
                Designing Spaces.
                <br />
                Creating Experiences.
              </h2>
              <p className="text-base text-[#252522]/75 leading-relaxed pt-2">
                {STUDIO_COPY.aboutLead}
              </p>
              <p className="text-sm text-[#252522]/65 leading-relaxed">
                {STUDIO_COPY.whoWeAre}
              </p>
              <div className="pt-4">
                <Link
                  to="/studio"
                  className="group inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#252522] border-b border-[#252522] pb-2 hover:text-[#A58B6B] hover:border-[#A58B6B] transition-colors"
                >
                  <span>Discover Our Studio</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Asymmetric Genuine LIKAH Photography Composition */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-5 md:gap-8 items-end">
              <ScrollReveal delay={0.08} className="col-span-12 sm:col-span-7">
                <ArchitecturalImage
                  src={HERO_MEDIA.secondaryExterior}
                  alt="Gabled terracotta and timber residence designed by LIKAH Design Studio"
                  aspectClass="aspect-[4/5]"
                />
              </ScrollReveal>
              <ScrollReveal delay={0.18} className="col-span-10 col-start-3 sm:col-span-5 sm:col-start-auto space-y-4">
                <ArchitecturalImage
                  src="/src/assets/likah/09-surumi-3-1c385a7.jpg"
                  alt="Sculpted teak lounge chairs and bronze linen drapery crafted by LIKAH Design Studio"
                  aspectClass="aspect-[4/5]"
                />
                <p className="text-xs text-[#252522]/60 leading-relaxed pt-1">
                  Established in Kerala, delivering integrated architecture, interiors,
                  and bespoke craftsmanship across residential and commercial spaces.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: FEATURED PROJECTS */}
      <section className="py-24 md:py-36 bg-[#FFFFFF] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Selected Works
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#252522] leading-[1.06]">
                Architecture &amp; Interiors Shaped by Context
              </h2>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#252522] border-b border-[#252522]/40 pb-2 hover:border-[#252522] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>

          <ProjectGrid projects={displayProjects} asymmetric />
        </div>
      </section>

      {/* SECTION 04: OUR EXPERTISE */}
      <section className="py-24 md:py-36 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Our Expertise
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#252522] leading-[1.06]">
                Six Integrated Disciplines Under One Roof
              </h2>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#252522] border-b border-[#252522]/40 pb-2 hover:border-[#252522] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <ServiceSection services={services} />
        </div>
      </section>

      {/* SECTION 05: OUR APPROACH */}
      <section className="py-24 md:py-36 bg-[#FFFFFF] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="max-w-2xl space-y-4 mb-16 md:mb-20">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              Our Approach
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#252522] leading-[1.06]">
              From First Conversation to Enduring Care
            </h2>
            <p className="text-base text-[#252522]/70 leading-relaxed pt-1">
              Every project unfolds through seven transparent stages designed for clarity,
              collaboration, and unhurried architectural craftsmanship.
            </p>
          </ScrollReveal>

          <ProcessTimeline />
        </div>
      </section>

      {/* SECTION 06: FEATURED GALLERY */}
      <section className="py-24 md:py-36 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Architectural Archive
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#252522] leading-[1.06]">
                Materiality, Light &amp; Detail
              </h2>
            </div>
            <p className="text-sm text-[#252522]/65 max-w-sm">
              Select any photograph to inspect joinery, natural light, and spatial
              proportions in full-screen view.
            </p>
          </ScrollReveal>

          <ImageGallery items={displayGallery} />
        </div>
      </section>

      {/* OPTIONAL VERIFIED TESTIMONIALS (Only rendered when published in Firestore CMS) */}
      {testimonials.length > 0 && (
        <section className="py-24 md:py-32 bg-[#FFFFFF] border-b border-[#E8E3DA]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
            <ScrollReveal className="space-y-4 mb-14">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Client Voices
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#252522]">
                Shared Reflections
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {testimonials.slice(0, 3).map((item) => (
                <ScrollReveal
                  key={item.id}
                  className="border-t border-[#E8E3DA] pt-8 space-y-5"
                >
                  <p className="font-serif text-2xl font-light text-[#252522] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <p className="text-xs tracking-[0.1em] text-[#252522]/65">
                    <span className="text-[#252522] font-medium">{item.clientName}</span>
                    {item.projectRef && ` · ${item.projectRef}`}
                    {item.location && ` · ${item.location}`}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 07: JOURNAL */}
      <section className="py-24 md:py-36 bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                The Journal
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light text-[#252522] leading-[1.06]">
                Perspectives on Architecture &amp; Living
              </h2>
            </div>

            <Link
              to="/journal"
              className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[#252522] border-b border-[#252522]/40 pb-2 hover:border-[#252522] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Read Journal</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {journal.slice(0, 3).map((article, idx) => (
              <ScrollReveal key={article.id} delay={idx * 0.08}>
                <Link
                  to={`/journal/${article.slug}`}
                  className="group block space-y-5"
                >
                  <ArchitecturalImage
                    src={article.coverImage}
                    alt={article.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#A58B6B]">
                      <span>{article.category}</span>
                      {article.publishedAt && (
                        <>
                          <span aria-hidden="true" className="mx-2 text-[#A99B89]">
                            ·
                          </span>
                          <span className="text-[#252522]/55">
                            {formatEditorialDate(article.publishedAt)}
                          </span>
                        </>
                      )}
                    </p>
                    <h3 className="font-serif text-2xl font-normal text-[#252522] leading-snug group-hover:text-[#A58B6B] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#252522]/65 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: CONTACT CTA */}
      <CTA />
    </PageTransition>
  );
};
