import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { CTA } from '../components/CTA';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';
import { formatEditorialDate } from '../utils/validation';

export const JournalDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { journal, settings } = useStudioData();

  const article = journal.find((a) => a.slug === slug) || null;

  usePageSeo({
    title:
      article?.seoTitle ||
      (article ? `${article.title} | LIKAH Journal` : 'Article Not Found | LIKAH Journal'),
    description:
      article?.seoDescription ||
      article?.excerpt ||
      'Editorial perspectives from LIKAH Design Studio.',
    image: article?.coverImage,
    path: `/journal/${slug ?? ''}`,
    gaMeasurementId: settings.gaMeasurementId,
  });

  if (!article) {
    return (
      <PageTransition>
        <section className="pt-44 pb-32 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 text-center space-y-6">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">404</p>
          <h1 className="font-serif text-5xl font-light text-[#252522]">
            Article Not Found
          </h1>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </Link>
        </section>
      </PageTransition>
    );
  }

  const paragraphs = article.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const related = journal.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <PageTransition>
      <article className="pt-36 pb-24 md:pt-44 md:pb-32 bg-[#F7F5F0]">
        <div className="max-w-[1040px] mx-auto px-6 md:px-10">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#A58B6B] hover:text-[#252522] transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Journal</span>
          </Link>

          <ScrollReveal className="space-y-6">
            <p className="text-xs text-[#A58B6B]">
              <span>{article.category}</span>
              {article.publishedAt && (
                <>
                  <span aria-hidden="true" className="mx-2.5 text-[#A99B89]">
                    ·
                  </span>
                  <span className="text-[#252522]/60">
                    {formatEditorialDate(article.publishedAt)}
                  </span>
                </>
              )}
              <span aria-hidden="true" className="mx-2.5 text-[#A99B89]">
                ·
              </span>
              <span className="text-[#252522]/60">{article.authorName}</span>
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#252522] leading-[1.08]">
              {article.title}
            </h1>

            <p className="text-lg text-[#252522]/75 leading-relaxed max-w-2xl">
              {article.excerpt}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="my-12 md:my-16">
            <ArchitecturalImage
              src={article.coverImage}
              alt={article.title}
              aspectClass="aspect-[16/10]"
              priority
            />
          </ScrollReveal>

          <div className="max-w-2xl mx-auto space-y-6 text-base text-[#252522]/85 leading-[1.85]">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-20 bg-[#FFFFFF] border-t border-[#E8E3DA]">
          <div className="max-w-[1040px] mx-auto px-6 md:px-10">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B] mb-8">
              Further Reading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {related.map((item) => (
                <Link key={item.id} to={`/journal/${item.slug}`} className="group block space-y-4">
                  <ArchitecturalImage
                    src={item.coverImage}
                    alt={item.title}
                    aspectClass="aspect-[16/10]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#A58B6B]">{item.category}</p>
                    <h3 className="font-serif text-2xl text-[#252522] group-hover:text-[#A58B6B] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </PageTransition>
  );
};
