import React from 'react';
import { Reveal } from './Reveal';

/**
 * Editorial section header with index marker, hairline accent, and expressive Space Grotesk title.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  className = '',
}) {
  const isIvory = tone === 'ivory';
  const alignClasses = align === 'center' ? 'text-center items-center mx-auto max-w-3xl' : 'items-start';

  return (
    <Reveal className={`flex flex-col ${alignClasses} ${className}`}>
      {(index || eyebrow) && (
        <div className={`mb-5 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
          {index && (
            <span
              className={`font-[var(--font-display)] text-[0.7rem] font-semibold tracking-[0.2em] ${
                isIvory ? 'text-[#1F9A54]' : 'text-[#E2B144]'
              }`}
            >
              {index}
            </span>
          )}
          <span
            className={`h-px w-8 ${isIvory ? 'bg-[#0E1310]/20' : 'bg-[#F4F1E8]/22'}`}
            aria-hidden="true"
          />
          {eyebrow && (
            <span
              className={`text-[0.68rem] font-semibold uppercase tracking-[0.24em] ${
                isIvory ? 'text-[#4B524D]' : 'text-[#A6A298]'
              }`}
            >
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <h2
        className={`text-[clamp(2.1rem,4.6vw,3.9rem)] font-medium uppercase leading-[1.03] tracking-[-0.03em] ${
          isIvory ? 'text-[#0E1310]' : 'text-[#F4F1E8]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-[1rem] leading-[1.7] md:text-[1.0625rem] ${
            isIvory ? 'text-[#4B524D]' : 'text-[#A6A298]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
