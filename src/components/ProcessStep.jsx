import React from 'react';
import { motion } from 'framer-motion';

/**
 * Individual milestone step inside the connected Process timeline.
 */
export function ProcessStep({ step, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col pl-12 lg:pl-0 lg:pt-12"
    >
      {/* Connector node */}
      <div
        aria-hidden="true"
        className="absolute top-1 left-0 flex h-8 w-8 items-center justify-center border border-[#E2B144]/55 bg-[#020202] lg:top-0 lg:left-0"
      >
        <span className="h-2 w-2 bg-[#1F9A54]" />
      </div>

      <span className="font-[var(--font-display)] text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#E2B144]">
        STEP {step.number}
      </span>

      <h3 className="mt-3 font-[var(--font-display)] text-2xl font-medium uppercase tracking-[-0.02em] text-[#F4F1E8]">
        {step.title}
      </h3>

      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F9A54]">
        {step.subtitle}
      </p>

      <p className="mt-4 text-[0.94rem] leading-[1.7] text-[#A6A298]">
        {step.description}
      </p>
    </motion.div>
  );
}
