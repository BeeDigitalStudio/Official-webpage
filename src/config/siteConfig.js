/**
 * Centralized business & site configuration for BEE Studio.
 * Update placeholder values below before production launch.
 * Never store private API keys or secrets in this file.
 */
export const siteConfig = {
  brand: {
    name: 'BEE',
    tagline: 'Sweet Ideas. Creative Minds. Quality That Lasts.',
    description:
      'BEE is an AI-powered digital creative studio transforming business ideas into refined digital experiences across Saudi Arabia and the United Arab Emirates.',
    availabilityLabel: 'AVAILABLE FOR NEW PROJECTS',
    copyrightHolder: 'BEE Studio',
  },

  // Configurable canonical URL (override via VITE_SITE_URL)
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://bee-studio.example',

  // Public contact placeholders — replace with verified studio details
  contact: {
    email: 'hello@bee-studio.example', // PLACEHOLDER: replace with studio email
    emailDisplay: 'hello@bee-studio.example',
    whatsappNumber: '+971000000000', // PLACEHOLDER: replace with full international format
    whatsappDisplay: '+971 00 000 0000',
    whatsappPrefill:
      'Hello BEE Studio, I would like to discuss a new digital project.',
    coverage: 'Saudi Arabia & United Arab Emirates',
    hubs: ['Riyadh, KSA', 'Dubai, UAE'],
    responseNote: 'Typically responds within 1 business day.',
  },

  // Placeholder social media URLs — replace with official studio profiles
  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://instagram.com/', // PLACEHOLDER
      handle: '@beestudio.placeholder',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://linkedin.com/', // PLACEHOLDER
      handle: 'BEE Studio',
    },
    {
      id: 'x',
      label: 'X',
      href: 'https://x.com/', // PLACEHOLDER
      handle: '@beestudio_placeholder',
    },
    {
      id: 'behance',
      label: 'Behance',
      href: 'https://behance.net/', // PLACEHOLDER
      handle: 'beestudio',
    },
  ],

  // Configurable contact form integration endpoint (Formspree, Web3Forms, or custom API)
  // Set VITE_CONTACT_FORM_ENDPOINT in your .env file. No credentials are kept in source.
  form: {
    endpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
    countries: [
      'Saudi Arabia',
      'United Arab Emirates',
      'Other GCC Country',
      'International',
    ],
    services: [
      'Web Development',
      'Brand Identity',
      'Graphic Design',
      'Website Maintenance',
      'Website Testing',
      'Other',
    ],
    // Estimated project budget tiers in USD (configurable)
    budgets: [
      'Under $2,500 USD',
      '$2,500 – $5,000 USD',
      '$5,000 – $10,000 USD',
      '$10,000 – $20,000 USD',
      '$20,000+ USD',
      'Not sure yet — let us advise',
    ],
  },
};

export function getWhatsAppUrl() {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(siteConfig.contact.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}
