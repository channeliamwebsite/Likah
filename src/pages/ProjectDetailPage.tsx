import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProjectCard } from '../components/ProjectCard';
import { CTA } from '../components/CTA';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects, settings } = useStudioData();
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  usePageSeo({
    title: project?.seoTitle || (project ? `${project.title} | LIKAH Design Studio` : 'Project Not Found | LIKAH Design Studio'),
    description:
      project?.seoDescription ||
      project?.description ||
      'Architecture and interior design portfolio by LIKAH Design Studio.',
    image: project?.coverImage,
    path: `/projects/${slug ?? ''}`,
    gaMeasurementId: settings.gaMeasurementId,
  });

  const galleryImages = project
    ? Array.from(new Set([project.coverImage, ...(project.galleryImages || [])])).filter(Boolean)
    : [];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1));
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : i === galleryImages.length - 1 ? 0 : i + 1));
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, galleryImages.length]);

  if (!project) {
    return (
      <PageTransition>
        <section className="pt-44 pb-32 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 text-center space-y-6">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">404</p>
          <h1 className="font-serif text-5xl font-light text-[#252522]">
            Project Not Found
          </h1>
          <p className="text-sm text-[#252522]/65 max-w-md mx-auto">
            The architectural project you requested could not be located in our archive.
          </p>
          <div className="pt-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Portfolio</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const prevProject =
    projects.length > 1
      ? projects[(projectIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1 ? projects[(projectIndex + 1) % projects.length] : null;
  const relatedProjects = projects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <PageTransition>
      {/* Full-Screen Project Hero */}
      <section className="relative h-[86svh] min-h-[580px] max-h-[960px] bg-[#252522] flex items-end overflow-hidden">
        <motion.div
          initial={prefersReducedMotion ? undefined : { scale: 1.06, opacity: 0.75 }}
          animate={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={project.coverImage}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/75"
          />
        </motion.div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pb-14 md:pb-20 pt-32">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#E8E3DA] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>

          <p className="text-xs tracking-[0.18em] uppercase text-[#E8E3DA]/85 mb-3">
            <span>{project.category}</span>
            {project.location && (
              <>
                <span aria-hidden="true" className="mx-2.5">
                  ·
                </span>
                <span>{project.location}</span>
              </>
            )}
          </p>

          <h1 className="font-serif text-white text-4xl sm:text-5xl lg:text-7xl font-light leading-[1.05] max-w-4xl">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Architectural Narrative & Design Concept */}
      <section className="py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Metadata Column */}
            <ScrollReveal className="lg:col-span-4 space-y-6 border-t border-[#E8E3DA] pt-6">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#A58B6B] mb-1">
                  Discipline
                </p>
                <p className="text-sm text-[#252522]">{project.category}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#A58B6B] mb-1">
                  Location
                </p>
                <p className="text-sm text-[#252522]">{project.location || 'Kerala, India'}</p>
              </div>
              {project.scope && (
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#A58B6B] mb-1">
                    Scope of Work
                  </p>
                  <p className="text-sm text-[#252522]/80 leading-relaxed">{project.scope}</p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#A58B6B] mb-1">
                    Year
                  </p>
                  <p className="text-sm text-[#252522] tabular-nums">{project.year}</p>
                </div>
              )}
            </ScrollReveal>

            {/* Editorial Description & Concept */}
            <ScrollReveal delay={0.1} className="lg:col-span-8 space-y-10">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                  Project Overview
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-light text-[#252522] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.concept && (
                <div className="border-t border-[#E8E3DA] pt-8 space-y-3">
                  <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                    Design Concept
                  </p>
                  <p className="text-base text-[#252522]/75 leading-relaxed max-w-3xl">
                    {project.concept}
                  </p>
                </div>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Project Image Gallery */}
      <section className="py-20 md:py-28 bg-[#FFFFFF] border-b border-[#E8E3DA]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
            {galleryImages.map((imgUrl, idx) => {
              const wide = idx % 3 === 0;
              return (
                <ScrollReveal
                  key={`${imgUrl}-${idx}`}
                  delay={(idx % 2) * 0.06}
                  className={wide ? 'md:col-span-12' : 'md:col-span-6'}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Inspect photograph ${idx + 1} of ${project.title}`}
                    className="group relative block w-full overflow-hidden bg-[#E8E3DA] cursor-pointer"
                  >
                    <ArchitecturalImage
                      src={imgUrl}
                      alt={`${project.title} — Photograph ${idx + 1}`}
                      aspectClass={wide ? 'aspect-[16/9]' : 'aspect-[4/5]'}
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 w-10 h-10 bg-black/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="w-4 h-4" />
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Previous / Next Navigation */}
      {(prevProject || nextProject) && (
        <section className="bg-[#F7F5F0] border-b border-[#E8E3DA]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E8E3DA]">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group py-12 sm:pr-10 flex flex-col items-start gap-2"
              >
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#A58B6B]">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  <span>Previous Project</span>
                </span>
                <span className="font-serif text-2xl sm:text-3xl text-[#252522] group-hover:text-[#A58B6B] transition-colors">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group py-12 sm:pl-10 flex flex-col sm:items-end gap-2"
              >
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#A58B6B]">
                  <span>Next Project</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="font-serif text-2xl sm:text-3xl text-[#252522] group-hover:text-[#A58B6B] transition-colors sm:text-right">
                  {nextProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </section>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-24 bg-[#FFFFFF]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
            <div className="space-y-3 mb-12">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                Continue Exploring
              </p>
              <h2 className="font-serif text-4xl font-light text-[#252522]">
                Related Commissions
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.id} project={rel} aspectClass="aspect-[16/10]" />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />

      {/* Project Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && galleryImages[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#161614]/96 text-[#F7F5F0] flex flex-col justify-between p-5 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs tracking-[0.18em] uppercase text-[#A99B89] tabular-nums">
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(galleryImages.length).padStart(2, '0')} · {project.title}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photograph"
                className="w-11 h-11 border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#252522] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((i) =>
                    i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1
                  )
                }
                aria-label="Previous image"
                className="absolute left-0 md:left-2 w-11 h-11 border border-white/20 bg-black/40 flex items-center justify-center hover:bg-white hover:text-[#252522] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <img
                src={galleryImages[lightboxIdx]}
                alt={`${project.title} — Photograph ${lightboxIdx + 1}`}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] max-w-[82vw] object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((i) =>
                    i === null ? null : i === galleryImages.length - 1 ? 0 : i + 1
                  )
                }
                aria-label="Next image"
                className="absolute right-0 md:right-2 w-11 h-11 border border-white/20 bg-black/40 flex items-center justify-center hover:bg-white hover:text-[#252522] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-[#A99B89] text-center">
              LIKAH Design Studio · {project.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};
