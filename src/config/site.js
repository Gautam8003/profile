const envEmail = import.meta.env?.VITE_CONTACT_EMAIL || '';
const envResumeUrl = import.meta.env?.VITE_RESUME_URL || '';
const envSiteUrl = import.meta.env?.VITE_SITE_URL || 'https://profile-ruddy-ten.vercel.app';

export const SITE = {
  name: 'Gautam Saravanan',
  initials: 'GS',
  headline: 'Software Engineer | Full-Stack, AI/ML & Agentic AI Developer',
  shortRole: 'Software Engineer · Full-Stack, AI/ML & Agentic AI',
  subline: 'Building production web platforms, intelligent workflows, and tailored IT solutions.',
  availability: 'Available for Engineering Roles & Select IT Projects • Remote / India (IST, UTC+5:30)',
  timezone: 'IST • UTC+5:30 • Remote & India',
  responseWindow: 'Typically within 24 hours',
  location: 'Ulundurpet, Tamil Nadu, India',
  githubUrl: 'https://github.com/Gautam8003',
  githubHandle: 'Gautam8003',
  linkedinUrl: 'https://www.linkedin.com/in/gautam1120',
  linkedinHandle: 'gautam1120',
  contactEmail: envEmail.trim(),
  resumePdfUrl: envResumeUrl.trim(),
  siteUrl: envSiteUrl.trim().replace(/\/+$/, '')
};
