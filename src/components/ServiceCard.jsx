import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon';

/**
 * Editorial ruled service row matching BEE's matte pitch-black, metallic gold,
 * and emerald brand aesthetic.
 */
export function ServiceCard({ service, index, onInquire }) {
  const accentHex = service.accent === 'honey' ? '#E2B144' : '#1F9A54';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border-t border-[#F4F1E8]/12 py-9 transition-colors duration-400 hover:bg-[#0D0D0A]/85 md:px-6 md:py-11 last:border-b"
    >
      {/* Animated left accent rule */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
        style={{ backgroundColor: accentHex }}
      />

      <div className="grid gap-6 md:grid-cols-12 md:items-start md:gap-8">
        {/* Number & icon */}
        <div className="flex items-center gap-5 md:col-span-3">
          <span
            className="font-[var(--font-display)] text-sm font-semibold tracking-[0.18em] transition-colors"
            style={{ color: accentHex }}
          >
            {service.number}
          </span>
          <div className="flex h-12 w-12 items-center justify-center border border-[#E2B144]/22 bg-[#020202] text-[#F4F1E8] transition-all duration-300 group-hover:border-[#E2B144]/55 group-hover:shadow-[0_0_20px_rgba(226,177,68,0.12)]">
            <ServiceIcon id={service.id} className="h-6 w-6" accentColor={accentHex} />
          </div>
        </div>

        {/* Title & description */}
        <div className="md:col-span-5">
          <h3 className="font-[var(--font-display)] text-xl font-semibold uppercase tracking-[-0.015em] text-[#F4F1E8] transition-transform duration-300 group-hover:translate-x-1 md:text-2xl">
            {service.title}
          </h3>
          <p className="mt-3 text-[0.95rem] font-medium leading-[1.6] text-[#F4F1E8]/88">
            {service.summary}
          </p>
          <p className="mt-2.5 text-[0.9rem] leading-[1.68] text-[#A6A298]">
            {service.description}
          </p>
        </div>

        {/* Deliverables + quick inquiry link */}
        <div className="flex flex-col justify-between gap-6 md:col-span-4 md:items-end">
          <ul className="flex flex-wrap gap-2 md:justify-end">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="border border-[#F4F1E8]/12 bg-[#020202]/85 px-3 py-1 text-[0.72rem] font-medium text-[#F4F1E8]/78 transition-colors group-hover:border-[#E2B144]/30"
              >
                {item}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onInquire(service.title)}
            className="inline-flex items-center gap-2 self-start text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#E2B144] transition-colors hover:text-[#F2CE6D] md:self-end cursor-pointer"
          >
            <span>Discuss this service</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
