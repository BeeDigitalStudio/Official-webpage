import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import beeEmblem from '../assets/bee-emblem.jpg';

/**
 * Hero focal composition pairing the official glowing gold circuit-bee emblem
 * with restrained orbital rings and subtle emerald honeycomb geometry.
 */
export function HeroVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex aspect-square w-full max-w-[500px] items-center justify-center select-none">
      {/* Warm gold + subtle emerald ambient depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(226,177,68,0.18) 0%, rgba(31,154,84,0.08) 42%, rgba(2,2,2,0) 72%)',
        }}
      />

      {/* Animated geometric orbital frame SVG */}
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="beeGoldOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2B144" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#1F9A54" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E2B144" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="beeGreenArc" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1F9A54" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E2B144" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer dashed gold orbit */}
        <motion.circle
          cx="300"
          cy="300"
          r="268"
          fill="none"
          stroke="url(#beeGoldOrbit)"
          strokeWidth="1"
          strokeDasharray="6 11"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '300px 300px' }}
        />

        {/* Secondary counter-rotating subtle emerald arc */}
        <motion.circle
          cx="300"
          cy="300"
          r="238"
          fill="none"
          stroke="url(#beeGreenArc)"
          strokeWidth="1.2"
          strokeDasharray="180 420"
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '300px 300px' }}
        />

        {/* Precision hairline crosshair */}
        <line x1="20" y1="300" x2="580" y2="300" stroke="rgba(226,177,68,0.08)" strokeWidth="0.8" />
        <line x1="300" y1="20" x2="300" y2="580" stroke="rgba(226,177,68,0.08)" strokeWidth="0.8" />

        {/* Subtle hex frame behind emblem */}
        <polygon
          points="300,66 502,183 502,417 300,534 98,417 98,183"
          fill="none"
          stroke="rgba(226,177,68,0.18)"
          strokeWidth="1"
        />

        {/* Corner node dots */}
        <circle cx="300" cy="66" r="3" fill="#E2B144" />
        <circle cx="502" cy="183" r="2.8" fill="#1F9A54" />
        <circle cx="98" cy="417" r="2.8" fill="#1F9A54" />
        <circle cx="300" cy="534" r="3" fill="#E2B144" />

        {/* Technical labels */}
        <text
          x="38"
          y="58"
          fill="rgba(226,177,68,0.58)"
          fontSize="10"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="2.6"
        >
          DEVELOP · VALIDATE · SUSTAIN
        </text>
        <text
          x="456"
          y="556"
          fill="rgba(31,154,84,0.78)"
          fontSize="10"
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="2.4"
        >
          KSA · UAE
        </text>
      </svg>

      {/* Central official glowing gold circuit-bee emblem */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-[64%] max-w-[300px] overflow-hidden rounded-[22%] shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_55px_rgba(226,177,68,0.22)] ring-1 ring-[#E2B144]/40"
      >
        <img
          src={beeEmblem}
          alt="Official BEE glowing gold circuit-bee honeycomb emblem"
          width="448"
          height="448"
          className="block h-full w-full object-cover"
        />
      </motion.div>

      {/* Refined datum caption */}
      <div className="pointer-events-none absolute -bottom-1 left-2 z-20 hidden border border-[#E2B144]/22 bg-[#020202]/92 px-4 py-2.5 backdrop-blur-sm sm:block">
        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#E2B144]">
          Signature Promise
        </p>
        <p className="mt-0.5 font-[var(--font-display)] text-xs font-medium tracking-wide text-[#F4F1E8]">
          Excellence Is Our Signature.
        </p>
      </div>
    </div>
  );
}
