import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BeeLogoFull } from './BeeLogo';
import { navLinks } from '../data/navigation';
import { services } from '../data/services';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#F4F1E8]/10 bg-[#020202]">
      <div className="mx-auto max-w-[1380px] px-5 pt-20 pb-12 sm:px-8 lg:px-12">
        {/* Top grid */}
        <div className="grid gap-12 pb-16 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="BEE Digital Studio — Back to top" className="inline-flex">
              <BeeLogoFull className="w-60 sm:w-72" />
            </a>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-[1.7] text-[#A6A298]">
              {siteConfig.brand.description}
            </p>
            <p className="mt-5 font-[var(--font-display)] text-sm font-medium tracking-wide text-[#E2B144]">
              &ldquo;{siteConfig.brand.tagline}&rdquo;
            </p>
          </div>

          {/* Navigation links */}
          <div className="sm:col-span-6 lg:col-span-2 lg:col-start-6">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#F4F1E8]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#A6A298] transition-colors hover:text-[#F4F1E8]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#F4F1E8]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[#A6A298] transition-colors hover:text-[#1F9A54]"
                  >
                    {service.title
                      .toLowerCase()
                      .replace(/\b\w/g, (c) => c.toUpperCase())
                      .replace('& Qa', '& QA')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#F4F1E8]">
              Connect
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#A6A298]">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-[#F4F1E8]"
                >
                  {siteConfig.contact.emailDisplay}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#1F9A54]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-1 text-xs text-[#A6A298]/80">
                {siteConfig.contact.coverage}
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {siteConfig.social.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#A6A298] transition-colors hover:text-[#E2B144]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F4F1E8]/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A6A298]">
            &copy; {year} {siteConfig.brand.copyrightHolder}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2.5 border border-[#F4F1E8]/14 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#F4F1E8] transition-all hover:border-[#E2B144] hover:text-[#E2B144] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
