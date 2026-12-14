export const PORTFOLIO_ROUTES = {
  home: '/',
  about: '/about',
  skills: '/skills',
  projects: '/projects',
  experience: '/experience',
  achievements: '/achievements',
  contact: '/contact',
} as const;

export type PortfolioRoutePath = (typeof PORTFOLIO_ROUTES)[keyof typeof PORTFOLIO_ROUTES];

const HASH_TO_ROUTE: Record<string, string> = {
  '#home': '/',
  '#hero': '/',
  '#about': '/about',
  '#education': '/about',
  '#skills': '/skills',
  '#projects': '/projects',
  '#experience': '/experience',
  '#certifications': '/achievements',
  '#activities': '/achievements',
  '#achievements': '/achievements',
  '#contact': '/contact',
};

/**
 * Normalizes legacy single-page hash links (e.g. from older Firestore CMS documents)
 * into multi-page React Router paths while preserving external URLs and valid routes.
 */
export function normalizePortfolioHref(href?: string, isExternal?: boolean): string {
  const raw = (href || '').trim();
  if (!raw) return '/';
  if (isExternal || /^https?:\/\//i.test(raw) || raw.startsWith('mailto:') || raw.startsWith('tel:')) {
    return raw;
  }
  if (raw.startsWith('#')) {
    return HASH_TO_ROUTE[raw.toLowerCase()] || '/';
  }
  if (raw.startsWith('/')) {
    return raw;
  }
  return `/${raw}`;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  eyebrow: string;
}

export const ROUTE_SEO_META: Record<string, RouteSeoMeta> = {
  '/': {
    eyebrow: 'Developer & Security Portfolio',
    title: 'Rushikesh Toge | Computer Engineering & Cybersecurity Portfolio',
    description:
      'Portfolio of Rushikesh Toge, a Computer Engineering student at DYPCOEI Pune focused on cybersecurity, full-stack web development, AI, and CareerNest.',
  },
  '/about': {
    eyebrow: 'Biography & Academics',
    title: 'About Me | Rushikesh Toge',
    description:
      'Learn about Rushikesh Toge — B.Tech Computer Engineering undergraduate at DYPCOEI Pune (9.39 CGPA), educational background, spoken languages, and career interests.',
  },
  '/skills': {
    eyebrow: 'Technical Arsenal',
    title: 'Technical Skills | Rushikesh Toge',
    description:
      'Explore Rushikesh Toge’s technical stack across C, C++, Python, Flask, MySQL, Web Development, Core CS, Computer Systems, Git/GitHub, AI APIs, and Cybersecurity.',
  },
  '/projects': {
    eyebrow: 'Engineering Builds',
    title: 'Projects | Rushikesh Toge',
    description:
      'Explore software engineering builds by Rushikesh Toge, including CareerNest — an AI-assisted educational and career guidance platform.',
  },
  '/experience': {
    eyebrow: 'Internships & Training',
    title: 'Experience | Rushikesh Toge',
    description:
      'Internship experience in C++ programming at Thiranex, practical full-stack leadership on CareerNest, and hands-on industrial training in robotics and IIoT.',
  },
  '/achievements': {
    eyebrow: 'Credentials & Honors',
    title: 'Achievements & Certifications | Rushikesh Toge',
    description:
      'Verified certifications from IBM, NPTEL (IIT Madras), NASA ARSET, and Imarticus Learning, academic achievements (9.39 CGPA), and technical workshops.',
  },
  '/contact': {
    eyebrow: 'Connect',
    title: 'Contact | Rushikesh Toge',
    description:
      'Contact Rushikesh Toge for internships, software engineering, and cybersecurity collaborations via email, phone, GitHub, LinkedIn, or the contact form.',
  },
};
