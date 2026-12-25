import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { services } from '../data/services';

/**
 * Rich matte obsidian-carbon section with subtle gold honeycomb pattern
 * matching the official BEE brand identity.
 */
export function Services({ onSelectService }) {
  return (
    <section
      id="services"
      aria-label="Services"
      className="relative border-y border-[#E2B144]/14 bg-[#070706] py-24 text-[#F4F1E8] md:py-32 lg:py-36"
    >
      {/* Subtle matte gold honeycomb background inspired by the official emblem */}
      <div
        aria-hidden="true"
        className="honeycomb-bg pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_50%,black_25%,transparent_100%)]"
      />

      {/* Restrained top gold hairline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E2B144]/40 to-transparent"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title="What we bring to the table."
            description="Five focused disciplines working together—from strategic identity and high-performance engineering to ongoing technical care and rigorous QA."
          />

          <p className="shrink-0 font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#E2B144] lg:pb-2">
            05 Core Disciplines
          </p>
        </div>

        <div className="mt-14 md:mt-16">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onInquire={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
