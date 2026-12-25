import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const baseClasses =
  'group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E2B144] cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary:
    'bg-[#E2B144] text-[#020202] border border-[#E2B144] hover:bg-[#F2CE6D] hover:border-[#F2CE6D] shadow-[0_0_24px_rgba(226,177,68,0.16)] active:scale-[0.985]',
  secondary:
    'bg-transparent text-[#F4F1E8] border border-[#E2B144]/32 hover:border-[#E2B144] hover:text-[#E2B144] active:scale-[0.985]',
  gold:
    'bg-[#E2B144] text-[#020202] border border-[#E2B144] hover:bg-[#F2CE6D] hover:border-[#F2CE6D] shadow-[0_0_28px_rgba(226,177,68,0.2)] active:scale-[0.985]',
  emerald:
    'bg-[#1F9A54] text-[#F4F1E8] border border-[#1F9A54] hover:bg-[#2BC16D] hover:border-[#2BC16D] active:scale-[0.985]',
  ghost:
    'px-0 py-2 bg-transparent text-[#F4F1E8] border-b border-[#F4F1E8]/25 hover:border-[#E2B144] hover:text-[#E2B144]',
};

/**
 * Reusable refined button / link component with consistent tracking & subtle arrow motion.
 */
export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  icon: Icon,
  ...rest
}) {
  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {Icon ? (
        <Icon className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      ) : showArrow ? (
        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {inner}
    </button>
  );
}
