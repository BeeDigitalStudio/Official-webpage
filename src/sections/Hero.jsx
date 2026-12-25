import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '../components/Button';
import { HeroVisual } from '../components/HeroVisual';
import { siteConfig } from '../config/siteConfig';

export function Hero() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#020202] pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Architectural hairline background grid */}
      <div
        aria-hidden="true"
        className="grid-hairline pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_72%_64%_at_65%_42%,black_30%,transparent_100%)]"
      />

      {/* Subtle gold & emerald ambient glow anchored behind emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[620px] w-[620px] rounded-full opacity-28 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #E2B144 0%, #1F9A54 42%, rgba(2,2,2,0) 72%)' }}
      />

      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left editorial headline & CTAs */}
          <div className="lg:col-span-7">
            {/* Availability indicator */}
            <motion.div
              {...fadeUp(0.04)}
              className="mb-8 inline-flex items-center gap-3 border border-[#F4F1E8]/14 bg-[#0B0B09]/85 px-4 py-2 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1F9A54] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2BC16D]" />
              </span>
              <span className="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-[#F4F1E8]/90">
                {siteConfig.brand.availabilityLabel}
              </span>
            </motion.div>

            {/* Primary H1 */}
            <motion.h1
              {...fadeUp(0.14)}
              className="font-[var(--font-display)] text-[clamp(2.55rem,6.3vw,5.4rem)] font-medium uppercase leading-[0.98] tracking-[-0.035em] text-[#F4F1E8]"
            >
              We build digital experiences{' '}
              <span className="text-[#E2B144]">that</span>{' '}
              <span className="relative inline-block">
                matter
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-[3px] bg-gradient-to-r from-[#E2B144] to-[#1F9A54]"
                />
              </span>
              <span className="text-[#1F9A54]">.</span>
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              {...fadeUp(0.24)}
              className="mt-8 max-w-xl text-[1.02rem] leading-[1.75] text-[#A6A298] md:text-[1.12rem]"
            >
              BEE is a creative digital studio transforming ideas into powerful digital experiences
              through innovative web development, thoughtful branding, and creative design.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.34)}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Button href="#contact" variant="primary">
                Start a project
              </Button>
              <Button href="#work" variant="secondary">
                Explore our work
              </Button>
            </motion.div>

            {/* Regional studio positioning bar */}
            <motion.div
              {...fadeUp(0.44)}
              className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#F4F1E8]/10 pt-6 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#A6A298]"
            >
              <span className="inline-flex items-center gap-2.5">
                <span className="h-px w-5 bg-[#E2B144]" aria-hidden="true" />
                Saudi Arabia &amp; UAE
              </span>
              <span className="inline-flex items-center gap-2.5">
                <span className="h-px w-5 bg-[#1F9A54]" aria-hidden="true" />
                Web · Brand · Design · QA
              </span>
            </motion.div>
          </div>

          {/* Right abstract honeycomb digital composition */}
          <motion.div
            {...(prefersReduced
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.96 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                })}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroVisual />
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="mt-14 hidden items-center justify-end lg:flex">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#A6A298] transition-colors hover:text-[#E2B144]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
