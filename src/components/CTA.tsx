import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useStudioData } from '../hooks/useStudioData';
import { ScrollReveal } from './ScrollReveal';

export const CTA: React.FC = () => {
  const { settings } = useStudioData();

  return (
    <section className="bg-[#EFECE5] border-t border-[#E8E3DA] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
              Begin a Conversation
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#252522] leading-[1.06]">
              Let’s Create Something Extraordinary.
            </h2>
            <p className="text-base text-[#252522]/70 max-w-xl leading-relaxed">
              Whether you are commissioning a private residence, reimagining an interior,
              or planning a turnkey commercial build in Kerala, we welcome you to our studio.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase hover:bg-[#A58B6B] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 border border-[#252522]/30 text-[#252522] text-xs tracking-[0.16em] uppercase hover:border-[#252522] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#E8E3DA] lg:pl-12 space-y-6 text-sm text-[#252522]/75">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                Studio Address
              </p>
              <p className="leading-relaxed">{settings.address}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                  Direct Telephone
                </p>
                <p className="tabular-nums">{settings.primaryPhone}</p>
                {settings.secondaryPhone && (
                  <p className="tabular-nums mt-0.5">{settings.secondaryPhone}</p>
                )}
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B] mb-2">
                  Hours
                </p>
                <p>{settings.officeHours}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
