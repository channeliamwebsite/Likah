import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { ContactForm } from '../components/ContactForm';
import { useStudioData } from '../hooks/useStudioData';
import { usePageSeo } from '../hooks/usePageSeo';

export const ContactPage: React.FC = () => {
  const { settings } = useStudioData();

  usePageSeo({
    title: 'Contact & Project Enquiries | LIKAH Design Studio',
    description:
      'Start a project or visit LIKAH Design Studio in Mulanthuruthy, Ernakulam, Kerala. Call +91 88487 31477 or send your project brief online.',
    path: '/contact',
    gaMeasurementId: settings.gaMeasurementId,
  });

  return (
    <PageTransition>
      <section className="pt-36 pb-24 md:pt-44 md:pb-32 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left Studio Info */}
            <ScrollReveal className="lg:col-span-5 space-y-10">
              <div className="space-y-5">
                <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
                  Contact Us
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#252522] leading-[1.06]">
                  Let’s Create Something Extraordinary.
                </h1>
                <p className="text-base text-[#252522]/75 leading-relaxed">
                  We value personal conversation and warmly welcome you to visit our
                  studio in Mulanthuruthy, or share your architectural brief below.
                </p>
              </div>

              <div className="border-t border-[#E8E3DA] pt-8 space-y-7 text-sm">
                <div>
                  <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                    Studio Address
                  </p>
                  <p className="text-[#252522] leading-relaxed">{settings.address}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                      Telephone
                    </p>
                    <p>
                      <a
                        href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
                        className="text-[#252522] hover:text-[#A58B6B] transition-colors tabular-nums"
                      >
                        {settings.primaryPhone}
                      </a>
                    </p>
                    {settings.secondaryPhone && (
                      <p className="mt-1">
                        <a
                          href={`tel:${settings.secondaryPhone.replace(/\s+/g, '')}`}
                          className="text-[#252522] hover:text-[#A58B6B] transition-colors tabular-nums"
                        >
                          {settings.secondaryPhone}
                        </a>
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                      Office Hours
                    </p>
                    <p className="text-[#252522]">{settings.officeHours}</p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#252522] text-xs tracking-[0.16em] uppercase text-[#252522] hover:bg-[#252522] hover:text-[#F7F5F0] transition-colors"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="border-t border-[#E8E3DA] pt-6 flex flex-wrap items-center gap-6 text-xs tracking-[0.14em] uppercase text-[#252522]/65">
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#252522] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#252522] transition-colors"
                  >
                    LinkedIn
                  </a>
                  {settings.facebookUrl && (
                    <a
                      href={settings.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#252522] transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {settings.youtubeUrl && (
                    <a
                      href={settings.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#252522] transition-colors"
                    >
                      YouTube
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>

            {/* Right Consultation Form */}
            <ScrollReveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
