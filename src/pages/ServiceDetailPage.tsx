import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProjectCard } from '../components/ProjectCard';
import { CTA } from '../components/CTA';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { services, projects, settings } = useStudioData();

  const service = services.find((s) => s.slug === slug) || null;

  usePageSeo({
    title:
      service?.seoTitle ||
      (service ? `${service.title} | LIKAH Design Studio` : 'Service Not Found | LIKAH Design Studio'),
    description:
      service?.seoDescription ||
      service?.summary ||
      'Architecture, interior design, construction, landscaping, furniture design, and bespoke furnishings by LIKAH Design Studio.',
    image: service?.coverImage,
    path: `/services/${slug ?? ''}`,
    gaMeasurementId: settings.gaMeasurementId,
  });

  if (!service) {
    return (
      <PageTransition>
        <section className="pt-44 pb-32 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 text-center space-y-6">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">404</p>
          <h1 className="font-serif text-5xl font-light text-[#252522]">
            Discipline Not Found
          </h1>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View All Services</span>
          </Link>
        </section>
      </PageTransition>
    );
  }

  const otherServices = services.filter((s) => s.id !== service.id);

  return (
    <PageTransition>
      {/* Full-Bleed Discipline Hero */}
      <section className="relative h-[74svh] min-h-[520px] max-h-[840px] bg-[#252522] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.coverImage}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/75"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pb-14 md:pb-20 pt-32">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#E8E3DA] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Disciplines</span>
          </Link>

          <p className="text-xs tracking-[0.2em] uppercase text-[#E8E3DA]/85 mb-3 tabular-nums">
            Discipline {service.number}
          </p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.04]">
            {service.title}
          </h1>
        </div>
      </section>

      {/* Narrative & Deliverables */}
      <section className="py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <ScrollReveal className="lg:col-span-7 space-y-8">
              <p className="font-serif text-3xl sm:text-4xl font-light text-[#252522] leading-snug">
                {service.summary}
              </p>
              <p className="text-base text-[#252522]/75 leading-relaxed">
                {service.description}
              </p>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase hover:bg-[#A58B6B] transition-colors"
                >
                  <span>Discuss a {service.title} Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-5 border-t border-[#E8E3DA] pt-8 space-y-6">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Scope &amp; Deliverables
              </p>
              <ul className="divide-y divide-[#E8E3DA] border-b border-[#E8E3DA]">
                {service.deliverables.map((item, idx) => (
                  <li key={item} className="py-4 flex items-baseline gap-4">
                    <span className="text-xs text-[#A58B6B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-[#252522]">{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {service.secondaryImage && (
            <ScrollReveal className="mt-16 md:mt-24">
              <ArchitecturalImage
                src={service.secondaryImage}
                alt={`${service.title} detail by LIKAH Design Studio`}
                aspectClass="aspect-[16/9] md:aspect-[21/10]"
              />
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Related Works */}
      <section className="py-24 bg-[#FFFFFF] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="space-y-3 mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              In Practice
            </p>
            <h2 className="font-serif text-4xl font-light text-[#252522]">
              Selected Studio Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.id} project={project} aspectClass="aspect-[16/10]" />
            ))}
          </div>
        </div>
      </section>

      {/* Other Disciplines */}
      <section className="py-20 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B] mb-8">
            Explore Other Disciplines
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={`/services/${other.slug}`}
                className="group border-t border-[#E8E3DA] pt-5 space-y-2"
              >
                <p className="text-xs text-[#A99B89] tabular-nums">{other.number}</p>
                <p className="font-serif text-2xl text-[#252522] group-hover:text-[#A58B6B] transition-colors">
                  {other.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </PageTransition>
  );
};
