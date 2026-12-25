import React from 'react';
import beeEmblem from '../assets/bee-emblem.jpg';
import beeLogoFull from '../assets/bee-logo-full.jpg';

/**
 * Compact BEE brand mark using the official glowing circuit-bee emblem + wordmark.
 */
export function BeeLogo({ className = '', showDescriptor = false }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={beeEmblem}
        alt="BEE Digital Studio emblem"
        width="38"
        height="38"
        className="h-9 w-9 shrink-0 rounded-[9px] object-cover ring-1 ring-[#E2B144]/35 shadow-[0_0_18px_rgba(226,177,68,0.16)] md:h-10 md:w-10"
      />
      <span className="flex flex-col leading-none">
        <span className="font-[var(--font-display)] text-[1.12rem] font-bold tracking-[0.22em] text-[#F4F1E8]">
          BEE
        </span>
        {showDescriptor && (
          <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.26em] text-[#E2B144]/85">
            Digital Studio
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * Full official horizontal BEE DIGITAL STUDIO logo lockup.
 * Uses mix-blend-lighten to dissolve its pure #000000 background cleanly on dark obsidian surfaces.
 */
export function BeeLogoFull({ className = 'w-64 sm:w-72', priority = false }) {
  return (
    <img
      src={beeLogoFull}
      alt="BEE Digital Studio — Develop · Validate · Sustain. Excellence is our signature."
      width="950"
      height="498"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-auto select-none object-contain mix-blend-lighten ${className}`}
    />
  );
}
