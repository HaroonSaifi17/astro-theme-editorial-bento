export const SITE = {
  name: 'Jane Doe',
  alternateName: 'Jane Smith',
  title: 'Jane Doe — Full Stack Developer',
  description:
    'Personal portfolio, engineering blog, and case studies by Jane Doe — full stack developer.',
  url: 'https://example.com',
  author: 'Jane Doe',
  twitter: '@janedoe',
  github: 'janedoe',
  linkedin: 'janedoe',
  leetcode: 'janedoe',
  email: 'me@example.com',
  status: 'LIVE' as const, // 'BUILDING' | 'SHIPPING' | 'LIVE'
};

export const TECH_STACK = [
  'TypeScript',
  'React',
  'Next.js',
  'Astro',
  'Svelte',
  'Node.js',
  'Tailwind CSS',
  'PostgreSQL',
  'Docker',
  'Git',
];

export const PROJECTS = [
  {
    title: 'Project Alpha',
    tech: 'React / Node.js / PostgreSQL / Tailwind',
    description:
      'A full-stack SaaS platform featuring live updates, drag-and-drop interfaces, and robust analytics dashboarding. Optimized query performance by 40% with database indexing.',
    href: '/case-studies/project-alpha',
  },
  {
    title: 'Project Beta',
    tech: 'Astro / Svelte / Tailwind CSS',
    description:
      'A high-performance blog and content hub featuring content collections, fuzzy search, and dark mode toggles. Achieved a perfect 100/100 Lighthouse score.',
    href: '/case-studies/project-beta',
  },
  {
    title: 'Project Gamma',
    tech: 'TypeScript / Node.js / CLI',
    description:
      'A command-line interface tool that simplifies environment variable management for multi-repo monorepos. Deployed as an open-source npm package.',
    href: 'https://github.com',
  },
  {
    title: 'Project Delta',
    tech: 'SvelteKit / Tailwind CSS / API',
    description:
      'A browser extension API client providing real-time request profiling and request chaining. Used by over 500 active developers.',
    href: 'https://github.com',
  },
];

export const EXPERIENCE = [
  {
    company: 'Tech Corp',
    role: 'Full Stack Developer',
    duration: "Jan '25 – Present",
    bullets: [
      'Architected scalable monorepo setup using npm workspaces, saving developer onboarding time by 30%.',
      'Engineered rich interactive client features using React and Svelte, ensuring type safety with TypeScript.',
      'Optimized backend API endpoints, cutting response latency by 20% through smart caching strategies.',
      'Authored 10+ developer guides and documented system architectures to support future scaling.',
    ],
  },
  {
    company: 'Startup Lab',
    role: 'Frontend Developer Intern',
    duration: "Jun '24 – Dec '24",
    bullets: [
      'Delivered 3+ client projects including e-commerce platforms and interactive dashboard interfaces.',
      'Maintained high standards for frontend accessibility and responsive design across all viewports.',
      'Collaborated closely with designers to build modular, reusable component libraries.',
    ],
  },
];
