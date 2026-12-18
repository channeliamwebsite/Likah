import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { CTA } from '../components/CTA';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';
import { JOURNAL_CATEGORIES } from '../types';
import { formatEditorialDate } from '../utils/validation';

export const JournalPage: React.FC = () => {
  const { journal, settings } = useStudioData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  usePageSeo({
    title: 'Journal | LIKAH Design Studio',
    description:
      'Editorial notes on architecture, home renovation in Kerala, interior inspiration, and LIKAH Design Studio’s seven-stage design process.',
    path: '/journal',
    gaMeasurementId: settings.gaMeasurementId,
  });

  const categories = ['All', ...JOURNAL_CATEGORIES];
  const filtered =
    selectedCategory === 'All'
      ? journal
      : journal.filter((article) => article.category === selectedCategory);

  const [leadArticle, ...restArticles] = filtered;

  return (
    <PageTransition>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <ScrollReveal className="max-w-3xl space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              The Journal
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[66px] font-light text-[#252522] leading-[1.04]">
              Notes on Architecture, Materiality &amp; Craft
            </h1>
            <p className="text-base text-[#252522]/70 leading-relaxed max-w-2xl">
              Reflections from our practice on renovation planning, interior composition,
              and thoughtful living in Kerala.
            </p>
          </ScrollReveal>

          <div
            role="tablist"
            aria-label="Filter journal by topic"
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#E8E3DA] pb-4"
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
                  className={`text-xs tracking-[0.14em] uppercase pb-3 -mb-[17px] border-b transition-colors whitespace-nowrap cursor-pointer ${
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
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 space-y-20">
          {filtered.length === 0 ? (
            <div className="py-20 text-center border border-[#E8E3DA] bg-[#F7F5F0]">
              <p className="font-serif text-2xl text-[#252522]">
                No entries published in this category yet.
              </p>
              <p className="text-sm text-[#252522]/60 mt-2">
                Select another topic or explore all published journal stories.
              </p>
            </div>
          ) : (
            <>
              {/* Lead Editorial Feature */}
              {leadArticle && (
                <ScrollReveal>
                  <Link
                    to={`/journal/${leadArticle.slug}`}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#E8E3DA]"
                  >
                    <div className="lg:col-span-7">
                      <ArchitecturalImage
                        src={leadArticle.coverImage}
                        alt={leadArticle.title}
                        aspectClass="aspect-[16/10]"
                        priority
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="lg:col-span-5 space-y-5">
                      <p className="text-xs text-[#A58B6B]">
                        <span>{leadArticle.category}</span>
                        {leadArticle.publishedAt && (
                          <>
                            <span aria-hidden="true" className="mx-2 text-[#A99B89]">
                              ·
                            </span>
                            <span className="text-[#252522]/55">
                              {formatEditorialDate(leadArticle.publishedAt)}
                            </span>
                          </>
                        )}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#252522] leading-[1.12] group-hover:text-[#A58B6B] transition-colors">
                        {leadArticle.title}
                      </h2>
                      <p className="text-sm text-[#252522]/70 leading-relaxed">
                        {leadArticle.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 pt-2 text-xs tracking-[0.16em] uppercase text-[#252522]">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              )}

              {/* Remaining Articles */}
              {restArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
                  {restArticles.map((article, idx) => (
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
                          <p className="text-sm text-[#252522]/65 leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CTA />
    </PageTransition>
  );
};
