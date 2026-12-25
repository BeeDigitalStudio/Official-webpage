import qalamImg from '../assets/project-qalam.jpg';
import soraiaImg from '../assets/project-soraia.jpg';
import velaImg from '../assets/project-vela.jpg';
import nooraImg from '../assets/project-noora.jpg';

/**
 * Centralized portfolio data structure.
 * IMPORTANT: Entries below are clearly identified CONCEPT PROJECTS built for
 * fictional brands to demonstrate BEE's visual craft and technical approach.
 * Replace or append real commercial projects here as BEE completes client work.
 */
export const portfolioCategories = [
  'All',
  'Web Development',
  'Brand Identity',
  'Graphic Design',
];

export const projects = [
  {
    id: 'qalam-atelier',
    title: 'Qalam Atelier',
    isConcept: true,
    conceptLabel: 'Concept Study',
    industry: 'Architecture & Interiors',
    location: 'Riyadh, Saudi Arabia',
    category: 'Web Development',
    tags: ['Web Development', 'Brand Identity'],
    shortDescription:
      'An editorial portfolio platform for a fictional Riyadh architectural practice focused on serene limestone geometry and contemporary desert living.',
    fullDescription:
      'Conceived as a calm digital monograph, Qalam Atelier translates architectural restraint into an immersive web experience. Generous negative space, structured typography, and deliberate pacing allow spatial photography to lead every narrative without interface clutter.',
    objectives: [
      'Establish a gallery-grade digital presence suited for high-value residential and hospitality inquiries.',
      'Organize architectural works with fluid filtering and tactile project narratives.',
      'Deliver fast page loading and effortless mobile browsing across GCC networks.',
    ],
    deliverables: [
      'Art Direction & Digital Identity',
      'Editorial Responsive Website',
      'Interactive Project Monograph System',
      'Technical SEO & Performance Optimization',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    image: qalamImg,
    imageAlt:
      'Minimalist luxury travertine stone arches with warm brass lighting representing the Qalam Atelier concept project',
    year: 'Concept',
  },
  {
    id: 'soraia-botanicals',
    title: 'Soraia Botanicals',
    isConcept: true,
    conceptLabel: 'Concept Study',
    industry: 'Beauty & Wellness',
    location: 'Dubai, UAE',
    category: 'Web Development',
    tags: ['Web Development', 'Brand Identity'],
    shortDescription:
      'A refined e-commerce storefront and packaging direction for a fictional Dubai botanical skincare house blending apothecary heritage with modern calm.',
    fullDescription:
      'Soraia Botanicals was designed to evoke sensory elegance through screen. Deep emerald tones meet warm travertine neutrals and honey-gold highlights, creating an intuitive storefront focused on ingredient storytelling, ritual clarity, and frictionless mobile checkout.',
    objectives: [
      'Design a tactile luxury skincare experience tailored to mobile-first shoppers in Dubai.',
      'Balance visual calm with clear product hierarchy and ingredient transparency.',
      'Create a modular visual language adaptable across seasonal campaign launches.',
    ],
    deliverables: [
      'Brand Identity & Color Architecture',
      'E-Commerce Storefront UX/UI',
      'Product Storytelling Modules',
      'Responsive QA & Accessibility Pass',
    ],
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'REST API'],
    image: soraiaImg,
    imageAlt:
      'Dark emerald frosted glass skincare dropper bottles on stone plinths with honey gold oil reflections representing the Soraia Botanicals concept project',
    year: 'Concept',
  },
  {
    id: 'vela-advisory',
    title: 'Vela Advisory',
    isConcept: true,
    conceptLabel: 'Concept Study',
    industry: 'Professional Services',
    location: 'Abu Dhabi, UAE',
    category: 'Brand Identity',
    tags: ['Brand Identity', 'Web Development'],
    shortDescription:
      'Digital brand system and corporate web experience for a fictional executive advisory firm serving emerging founders and institutional partners.',
    fullDescription:
      'Built around precision and quiet authority, Vela Advisory replaces predictable corporate clichés with architectural grid discipline, crisp typographic hierarchy, and restrained smoked-glass aesthetics that immediately signal trustworthiness to senior decision-makers.',
    objectives: [
      'Communicate institutional credibility without dated corporate templates.',
      'Develop a clear visual identity system scalable from pitch decks to web.',
      'Streamline executive consultation inquiries with structured service clarity.',
    ],
    deliverables: [
      'Logo System & Identity Guidelines',
      'Corporate Website Design & Build',
      'Design Token Architecture',
      'Presentation Visual Direction',
    ],
    technologies: ['React', 'Tailwind CSS', 'Design Tokens', 'Lucide Icons'],
    image: velaImg,
    imageAlt:
      'Minimalist smoked-glass architectural tower facade with geometric bronze-gold louvers representing the Vela Advisory concept project',
    year: 'Concept',
  },
  {
    id: 'noora-roasters',
    title: 'Noora Roasters',
    isConcept: true,
    conceptLabel: 'Concept Study',
    industry: 'Food & Specialty Beverage',
    location: 'Jeddah, Saudi Arabia',
    category: 'Graphic Design',
    tags: ['Graphic Design', 'Brand Identity'],
    shortDescription:
      'Packaging visual direction and campaign graphics for a fictional Jeddah specialty coffee roastery celebrating modern Saudi café culture.',
    fullDescription:
      'Noora Roasters explores how restrained packaging and cohesive social graphics can elevate an artisanal beverage brand. Matte ivory and deep forest-green surfaces accented with fine honey-gold rules establish an instantly recognizable visual signature across digital and print.',
    objectives: [
      'Craft an elevated, shelf-ready visual direction that stands out in a vibrant coffee scene.',
      'Design adaptable social media and promotional templates for product releases.',
      'Unify packaging, in-store mood, and digital campaign storytelling.',
    ],
    deliverables: [
      'Packaging Visual Concept',
      'Social Media Campaign Graphics',
      'Promotional Launch System',
      'Typography & Palette Guide',
    ],
    technologies: ['Visual Identity', 'Art Direction', 'Campaign Systems'],
    image: nooraImg,
    imageAlt:
      'Matte ceramic pour-over coffee setup with forest green and ivory canisters accented with gold lines representing the Noora Roasters concept project',
    year: 'Concept',
  },
];
