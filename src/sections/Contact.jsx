import React from 'react';
import { Mail, MessageCircle, MapPin, ArrowUpRight, Clock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig';

export function Contact({ preselectedService }) {
  return (
    <section
      id="contact"
      aria-label="Contact BEE Studio"
      className="relative bg-[#020202] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left contact details column */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title="Let's start a conversation."
              description="Share your goals, timeline, or questions. We review every inquiry carefully and reply with clear next steps."
            />

            <Reveal delay={0.12} className="mt-10 divide-y divide-[#F4F1E8]/10 border-y border-[#F4F1E8]/10">
              {/* Email */}
              <div className="flex items-start gap-4 py-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#F4F1E8]/14 bg-[#0B0B09] text-[#E2B144]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#A6A298]">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 inline-block font-[var(--font-display)] text-lg text-[#F4F1E8] transition-colors hover:text-[#E2B144]"
                  >
                    {siteConfig.contact.emailDisplay}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 py-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#F4F1E8]/14 bg-[#0B0B09] text-[#2BC16D]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#A6A298]">
                    WhatsApp
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-[var(--font-display)] text-lg text-[#F4F1E8] transition-colors hover:text-[#2BC16D]"
                  >
                    <span>{siteConfig.contact.whatsappDisplay}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Coverage */}
              <div className="flex items-start gap-4 py-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#F4F1E8]/14 bg-[#0B0B09] text-[#F4F1E8]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#A6A298]">
                    Service Coverage
                  </p>
                  <p className="mt-1 font-[var(--font-display)] text-lg text-[#F4F1E8]">
                    {siteConfig.contact.coverage}
                  </p>
                  <p className="mt-1 text-xs text-[#A6A298]">
                    {siteConfig.contact.hubs.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Response note */}
              <div className="flex items-start gap-4 py-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#F4F1E8]/14 bg-[#0B0B09] text-[#A6A298]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#A6A298]">
                    Response Time
                  </p>
                  <p className="mt-1 text-sm text-[#F4F1E8]/90">
                    {siteConfig.contact.responseNote}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Social media links */}
            <Reveal delay={0.18} className="mt-8">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#A6A298]">
                Follow BEE
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {siteConfig.social.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#F4F1E8]/14 px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#F4F1E8]/85 transition-colors hover:border-[#E2B144] hover:text-[#E2B144]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right validated contact form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <ContactForm preselectedService={preselectedService} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
