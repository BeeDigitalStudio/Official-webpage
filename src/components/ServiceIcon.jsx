import React from 'react';

/**
 * Bespoke minimalist geometric SVG icons for BEE's five services.
 */
export function ServiceIcon({ id, className = 'h-7 w-7', accentColor = '#1F9A54' }) {
  switch (id) {
    case 'web-development':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <line x1="3" y1="11" x2="29" y2="11" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="7" cy="8" r="1" fill={accentColor} />
          <circle cx="10.5" cy="8" r="1" fill="#E2B144" />
          <polyline
            points="12,17 9,20 12,23"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="20,17 23,20 20,23"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="17.5" y1="16" x2="14.5" y2="24" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'brand-identity':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <polygon
            points="16,9.5 21.5,12.7 21.5,19.3 16,22.5 10.5,19.3 10.5,12.7"
            stroke={accentColor}
            strokeWidth="1.4"
          />
          <circle cx="16" cy="16" r="1.8" fill={accentColor} />
        </svg>
      );

    case 'graphic-design':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="14" height="14" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="20" cy="20" r="8" stroke={accentColor} strokeWidth="1.4" />
          <line x1="4" y1="18" x2="18" y2="4" stroke="#E2B144" strokeWidth="1.2" />
          <circle cx="11" cy="11" r="1.6" fill="currentColor" />
        </svg>
      );

    case 'website-maintenance':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4a12 12 0 1 1-9.8 5.1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <polyline
            points="5,5 6.2,9.2 10.4,8"
            stroke={accentColor}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            points="16,10.5 21,13.4 21,19.1 16,22 11,19.1 11,13.4"
            stroke={accentColor}
            strokeWidth="1.4"
          />
          <circle cx="16" cy="16.2" r="1.5" fill="currentColor" />
        </svg>
      );

    case 'website-qa':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3 27,7.5 27,16.5 16,29 5,16.5 5,7.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polyline
            points="11,15.8 14.4,19.2 21.2,12"
            stroke={accentColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return null;
  }
}
