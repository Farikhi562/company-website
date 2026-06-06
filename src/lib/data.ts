// NEXA Tech Labs — Central Data

export const SITE = {
  name: 'NEXA Tech Labs',
  tagline: 'Applied AI. Useful systems. Real workflows.',
  taglineID: 'AI product studio untuk mahasiswa, UMKM, dan workflow bisnis nyata.',
  description:
    'NEXA Tech Labs is an AI product studio building practical digital systems for students, UMKM, and real-world workflows.',
  url: 'https://nexatechlabs.my.id',
  email: {
    hello: 'hello@nexatechlabs.my.id',
    contact: 'contact@nexatechlabs.my.id',
  },
  social: {
    github: 'https://github.com/nexatechlabs271-netizen',
    linkedin: 'https://www.linkedin.com/company/nexa-tech-labs',
    instagram: 'https://www.instagram.com/nexatechlabss?igsh=MXMxNmN2NjFqeHR6cA==',
    twitter: '#',
  },
}

export const PRODUCTS = [
  {
    slug: 'nexcamp',
    name: 'NexCamp',
    fullName: 'NexCamp / NEXA Campus Ecosystem',
    logo: '/logo-nexcamp.jpg',
    category: 'AI EdTech · Academic Productivity · SaaS',
    categoryShort: 'AI EdTech · SaaS',
    tagline: 'AI-powered academic productivity for Indonesian students.',
    description:
      'NexCamp is an AI-powered academic productivity platform built for Indonesian students — starting with Gunadarma as the pilot campus. It helps students manage schedules, deadlines, files, and academic workflows through a clean, intelligent interface.',
    features: [
      'Academic dashboard',
      'Manual class schedule',
      'Deadline tracker',
      'File & photo upload',
      'Natural language task input',
      'Smart reminders',
      'Study room (basic)',
      'Profile onboarding',
    ],
    status: 'Active Development',
    statusColor: 'teal' as const,
    techFocus: ['Next.js', 'Supabase', 'TypeScript', 'AI APIs', 'PostgreSQL'],
    cta: 'View Product',
    ctaHref: '/products#nexcamp',
  },
  {
    slug: 'nexa-sphere',
    name: 'NEXA Sphere',
    fullName: 'NEXA Sphere',
    logo: '/logo-nexasphere.png',
    category: 'AI SaaS · UMKM · Business Intelligence',
    categoryShort: 'AI SaaS · UMKM',
    tagline: 'Intelligent business operations for Indonesian UMKM.',
    description:
      'NEXA Sphere is a research-stage SaaS concept for UMKM F&B businesses. It focuses on HPP volatility mitigation, predictive analytics, dynamic pricing, inventory planning, and workflow automation — built for the operational realities of small Indonesian businesses.',
    features: [
      'HPP volatility mitigation',
      'Predictive analytics',
      'Dynamic pricing engine',
      'Inventory planning',
      'Workflow automation',
      'Business decision support',
    ],
    status: 'Research Concept',
    statusColor: 'amber' as const,
    techFocus: ['Python', 'Pandas', 'Scikit-learn', 'Supabase', 'Next.js'],
    cta: 'View Concept',
    ctaHref: '/products#nexa-sphere',
  },
  {
    slug: 'client-web-systems',
    name: 'Client Web Systems',
    fullName: 'Client Web Systems',
    logo: null,
    category: 'Web Development · UMKM · Business Website',
    categoryShort: 'Web Dev · UMKM',
    tagline: 'Modern web presence for UMKM and early-stage businesses.',
    description:
      'Web development services for UMKM, creators, and early-stage businesses. From clean landing pages to product catalogs, portfolio sites, and lightweight dashboards — built fast, built right.',
    features: [
      'Landing page development',
      'UMKM product catalog',
      'Portfolio website',
      'Business dashboard',
      'Supabase integration',
      'Frontend development',
    ],
    status: 'Active Service',
    statusColor: 'teal' as const,
    techFocus: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Vercel'],
    cta: 'Explore Service',
    ctaHref: '/services',
  },
  {
    slug: 'applied-ai-labs',
    name: 'Applied AI Labs',
    fullName: 'Applied AI Labs',
    logo: null,
    category: 'Research · Experiment · AI Workflow',
    categoryShort: 'Research · AI',
    tagline: 'Where NEXA experiments with practical AI applications.',
    description:
      'Applied AI Labs is NEXA\'s internal research and experiment space — exploring AI features like OCR for academic notes, deadline parsing, document understanding, academic assistants, and business workflow automation.',
    features: [
      'OCR academic notes',
      'AI deadline parser',
      'Document understanding',
      'Academic assistant',
      'Business workflow automation',
      'Business decision support',
    ],
    status: 'Research & Experimental',
    statusColor: 'purple' as const,
    techFocus: ['Python', 'AI APIs', 'Scikit-learn', 'Pandas', 'Next.js'],
    cta: 'Explore Labs',
    ctaHref: '/labs',
  },
]

export const LABS_EXPERIMENTS = [
  {
    name: 'AI Deadline Parser',
    description: 'Natural language input that extracts task deadlines and academic schedules automatically.',
    tag: 'Prototype',
    area: 'EdTech · NLP',
  },
  {
    name: 'OCR Academic Notes',
    description: 'Optical character recognition pipeline for handwritten and printed academic notes.',
    tag: 'Experimental',
    area: 'Computer Vision · EdTech',
  },
  {
    name: 'Academic File Assistant',
    description: 'AI assistant for organizing, tagging, and summarizing academic documents and files.',
    tag: 'Internal Research',
    area: 'Document AI · EdTech',
  },
  {
    name: 'UMKM Pricing Assistant',
    description: 'Dynamic pricing recommendation engine based on ingredient cost, demand, and market signals.',
    tag: 'Research Concept',
    area: 'Business Intelligence · UMKM',
  },
  {
    name: 'Business Workflow Automation',
    description: 'Automated operational workflows for small F&B and service businesses.',
    tag: 'Experimental',
    area: 'Automation · UMKM',
  },
  {
    name: 'Document Understanding',
    description: 'Structured extraction and comprehension from unstructured business and academic documents.',
    tag: 'Internal Research',
    area: 'Document AI · NLP',
  },
  {
    name: 'Academic Assistant',
    description: 'Context-aware AI assistant that helps students navigate academic tasks, reminders, and content.',
    tag: 'Prototype',
    area: 'EdTech · AI',
  },
]

export const SERVICES = [
  {
    name: 'Landing Page Development',
    description: 'Clean, conversion-focused landing pages built for UMKM, creators, and early-stage products.',
    icon: 'web',
  },
  {
    name: 'UMKM Product Catalog',
    description: 'Structured digital catalogs with product pages, categories, and contact integration.',
    icon: 'catalog',
  },
  {
    name: 'Portfolio Website',
    description: 'Personal or studio portfolio sites for freelancers, designers, developers, and creators.',
    icon: 'portfolio',
  },
  {
    name: 'Business Dashboard',
    description: 'Lightweight internal dashboards for tracking KPIs, inventory, orders, or operational data.',
    icon: 'dashboard',
  },
  {
    name: 'Supabase Integration',
    description: 'Backend setup with Supabase — auth, database, storage, and real-time data features.',
    icon: 'database',
  },
  {
    name: 'AI Feature Prototype',
    description: 'Quick-build AI feature prototypes: natural language input, document parsing, assistants.',
    icon: 'ai',
  },
  {
    name: 'Frontend Development',
    description: 'Component-based frontend development with React, Next.js, and Tailwind CSS.',
    icon: 'code',
  },
  {
    name: 'SaaS MVP Development',
    description: 'Focused MVP builds for early-stage SaaS ideas — fast, lean, and ready to validate.',
    icon: 'saas',
  },
]

export const TECH_STACK = [
  { name: 'Next.js', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Supabase', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Python', category: 'AI/ML' },
  { name: 'Pandas', category: 'AI/ML' },
  { name: 'Scikit-learn', category: 'AI/ML' },
  { name: 'Vercel', category: 'Deploy' },
  { name: 'AI APIs', category: 'AI/ML' },
  { name: 'GitHub', category: 'DevOps' },
]

export const TEAM = [
  {
    name: 'Muhamad Fauzan Al Farikhi',
    role: 'CEO / Founder',
    description: 'Product direction, strategy, and AI systems',
    initials: 'MF',
    isFounder: true,
    note: 'Informatics Student · Universitas Gunadarma · Full-Stack & AI Builder',
  },
  {
    name: 'Rian',
    role: 'CTO',
    description: 'Technical architecture and engineering',
    initials: 'R',
    isFounder: false,
  },
  {
    name: 'Iqbal',
    role: 'Project Manager',
    description: 'Timeline, coordination, and delivery',
    initials: 'IQ',
    isFounder: false,
  },
  {
    name: 'Udin',
    role: 'UI/UX Designer',
    description: 'Interface design and user experience',
    initials: 'U',
    isFounder: false,
  },
  {
    name: 'Rangga',
    role: 'QA',
    description: 'Testing and quality control',
    initials: 'RG',
    isFounder: false,
  },
  {
    name: 'Ucup',
    role: 'Marketing',
    description: 'Content, social media, and brand communication',
    initials: 'UC',
    isFounder: false,
  },
  {
    name: 'Mirza',
    role: 'Sales / Hunter',
    description: 'Prospecting, client outreach, and deal pipeline',
    initials: 'MZ',
    isFounder: false,
  },
]

export const PRINCIPLES = [
  {
    title: 'Practical AI over hype',
    description:
      'Every AI feature we build has to solve a real problem. No demo gimmicks, no vaporware. If it doesn\'t help someone work better, we don\'t ship it.',
  },
  {
    title: 'Workflow-first design',
    description:
      'We design around how people actually work — not around what looks impressive on a pitch deck. Products should feel natural to use from day one.',
  },
  {
    title: 'Build small, validate fast, scale carefully',
    description:
      'We start with the smallest useful version, test it with real users, and only scale what proves its value. No premature complexity.',
  },
]
