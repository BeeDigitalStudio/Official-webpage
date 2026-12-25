import React from 'react';
import { Reveal } from '../components/Reveal';
import { Button } from '../components/Button';

export function CTA() {
  return (
    <section
      aria-label="Call to action"
      className="relative bg-[#020202] py-10 md:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="honeycomb-bg relative overflow-hidden border border-[#E2B144]/22 bg-[#0B0B09] px-6 py-20 text-center sm:px-12 md:py-28">
          {/* Subtle architectural honeycomb accent lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 320"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            preserveAspectRatio="xMidYMid slice"
          >
            <polygon
              points="120,40 190,80 190,160 120,200 50,160 50,80"
              fill="none"
              stroke="#1F9A54"
              strokeWidth="1"
            />
            <polygon
              points="680,120 750,160 750,240 680,280 610,240 610,160"
              fill="none"
              stroke="#E2B144"
              strokeWidth="1"
            />
            <polygon
              points="400,-30 480,16 480,108 400,154 320,108 320,16"
              fill="none"
              stroke="#F4F1E8"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
          </svg>

          {/* Controlled emerald glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-35"
            style={{
              background:
                'radial-gradient(ellipse 60% 90% at 50% 100%, rgba(31,154,84,0.45) 0%, rgba(226,177,68,0.12) 45%, transparent 75%)',
            }}
          />

          <Reveal className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-[#E2B144]">
              <span className="h-px w-6 bg-[#E2B144]/70" aria-hidden="true" />
              Ready When You Are
              <span className="h-px w-6 bg-[#E2B144]/70" aria-hidden="true" />
            </span>

            <h2 className="mt-6 font-[var(--font-display)] text-[clamp(2.2rem,5vw,4.2rem)] font-medium uppercase leading-[1.02] tracking-[-0.03em] text-[#F4F1E8]">
              Your next big idea starts here.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-[1.75] text-[#A6A298] md:text-[1.08rem]">
              Let&apos;s create something meaningful together. Tell us about your business and
              discover what we can build.
            </p>

            <div className="mt-10 flex justify-center">
              <Button href="#contact" variant="gold">
                Let&apos;s build something
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
