import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { LikahLogo } from './LikahLogo';
import { useStudioData } from '../hooks/useStudioData';

export const Footer: React.FC = () => {
  const { services, settings } = useStudioData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#252522] text-[#F7F5F0]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" aria-label="LIKAH Design Studio">
              <LikahLogo height={22} className="text-[#F7F5F0]" />
            </Link>
            <p className="text-sm text-[#F7F5F0]/70 leading-relaxed max-w-sm">
              {settings.tagline}. Multidisciplinary architecture, interior design,
              construction, landscaping, custom furniture, and bespoke furnishings in Kerala.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs tracking-[0.12em] uppercase text-[#A99B89]">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F7F5F0] transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F7F5F0] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F7F5F0] transition-colors"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A99B89]">
              Studio
            </p>
            <ul className="space-y-3 text-sm text-[#F7F5F0]/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/studio" className="hover:text-white transition-colors">
                  About LIKAH
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Selected Projects
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-white transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A99B89]">
              Expertise
            </p>
            <ul className="space-y-3 text-sm text-[#F7F5F0]/80">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A99B89]">
              Studio Office
            </p>
            <address className="not-italic text-sm text-[#F7F5F0]/80 leading-relaxed space-y-3">
              <p>{settings.address}</p>
              <div className="space-y-1 pt-1">
                <p>
                  <a
                    href={`tel:${settings.primaryPhone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {settings.primaryPhone}
                  </a>
                </p>
                {settings.secondaryPhone && (
                  <p>
                    <a
                      href={`tel:${settings.secondaryPhone.replace(/\s+/g, '')}`}
                      className="hover:text-white transition-colors tabular-nums"
                    >
                      {settings.secondaryPhone}
                    </a>
                  </p>
                )}
              </div>
              <p className="text-xs text-[#A99B89] pt-1">{settings.officeHours}</p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A99B89]">
          <p>© {currentYear} {settings.studioName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-[#F7F5F0] transition-colors">
              Enquiries
            </Link>
            <Link to="/admin" className="hover:text-[#F7F5F0] transition-colors">
              Studio CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
