import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { advantages } from '../data/advantages';

export function WhyBee() {
  return (
    <section
      id="why-bee"
      aria-label="Why choose BEE"
      className="relative border-y border-[#F4F1E8]/10 bg-[#0B0B09] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left editorial header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                index="04"
                eyebrow="Why Choose BEE"
                title="Not just another digital agency."
                description="Businesses across Riyadh and Dubai don't need inflated promises—they need a disciplined partner who sweats every detail from strategy to launch and beyond."
              />

              {/* Hosting & domain highlight note */}
              <Reveal
                delay={0.14}
                className="mt-10 border border-[#1F9A54]/35 bg-[#020202]/70 p-6"
              >
                <div className="flex items-start gap-3.5">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2BC16D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#E2B144]">
                      Transparent Packaging
                    </p>
                    <p className="mt-2 text-sm leading-[1.68] text-[#A6A298]">
                      Hosting and domain costs are included within our agreed project package—no
                      separate hosting or domain invoices to manage.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right ruled ledger of 01–06 advantages */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#F4F1E8]/12 border-y border-[#F4F1E8]/12">
              {advantages.map((item, idx) => (
                <Reveal
                  key={item.number}
                  delay={idx * 0.05}
                  className={`group grid gap-4 py-8 transition-colors duration-300 sm:grid-cols-12 sm:gap-6 md:px-5 ${
                    item.highlight
                      ? 'bg-[#020202]/55 hover:bg-[#020202]/80'
                      : 'hover:bg-[#020202]/35'
                  }`}
                >
                  <div className="sm:col-span-2">
                    <span
                      className={`font-[var(--font-display)] text-sm font-semibold tracking-[0.2em] ${
                        item.highlight ? 'text-[#2BC16D]' : 'text-[#E2B144]'
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-[var(--font-display)] text-lg font-medium uppercase tracking-[-0.01em] text-[#F4F1E8] md:text-xl">
                        {item.title}
                      </h3>
                      {item.highlight && (
                        <span className="border border-[#1F9A54]/45 bg-[#1F9A54]/12 px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#2BC16D]">
                          Included
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-[#A6A298]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
