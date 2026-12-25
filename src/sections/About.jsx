import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { principles } from '../data/principles';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[#F4F1E8]/10 bg-[#020202] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial statement */}
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="About BEE"
              title="Creativity meets technology."
            />

            <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.03rem] leading-[1.78] text-[#A6A298] md:text-[1.08rem]">
              <p className="text-[#F4F1E8]/92">
                We believe every business deserves a digital presence that reflects its true
                potential.
              </p>
              <p>
                At BEE, we combine creativity, technology, and thoughtful execution to create
                digital experiences that help businesses stand out, connect with customers, and
                grow across Saudi Arabia, the UAE, and international markets.
              </p>
            </Reveal>

            {/* Quiet editorial typographic divider */}
            <Reveal
              delay={0.18}
              className="mt-10 flex items-center gap-4 border-l-2 border-[#1F9A54] pl-5"
            >
              <p className="font-[var(--font-display)] text-sm font-medium uppercase tracking-[0.14em] text-[#F4F1E8]/90">
                Built for clarity, craft, and lasting commercial trust.
              </p>
            </Reveal>
          </div>

          {/* Right architectural principles list (no generic 3-card grid) */}
          <div className="lg:col-span-6 lg:pt-6">
            <div className="divide-y divide-[#F4F1E8]/12 border-y border-[#F4F1E8]/12">
              {principles.map((item, idx) => (
                <Reveal
                  key={item.number}
                  delay={0.08 + idx * 0.08}
                  className="group grid gap-4 py-8 sm:grid-cols-12 sm:gap-6 md:py-10"
                >
                  <div className="sm:col-span-2">
                    <span className="font-[var(--font-display)] text-sm font-semibold tracking-[0.2em] text-[#E2B144]">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-[var(--font-display)] text-xl font-medium uppercase tracking-[-0.015em] text-[#F4F1E8] transition-colors duration-300 group-hover:text-[#2BC16D] md:text-[1.45rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-[1.72] text-[#A6A298]">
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
