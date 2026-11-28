import type { AnalysisResult } from "../types";

export const DEMO_ANALYSIS: AnalysisResult = {
  id: "demo-senior-product-designer",
  fileName: "Alex_Rivera_Product_Designer_CV.pdf",
  roleTitle: "Senior Product Designer",
  createdAt: new Date().toISOString(),
  matchScore: 87,
  keywordsScore: 68,
  clarityScore: 92,
  impactScore: 78,
  summary:
    "Strong visual systems and end-to-end product leadership across B2B SaaS workflows. Your portfolio metrics and cross-functional collaboration stand out, though adding explicit ATS keywords around design tokens, WCAG AA accessibility, and experimentation velocity will push you into the top 5%.",
  matchingSkills: [
    "Design Systems",
    "Figma & Prototyping",
    "User Research",
    "Cross-Functional Leadership",
    "Information Architecture",
    "Usability Testing",
  ],
  missingSkills: [
    "Design Tokens",
    "WCAG 2.2 Accessibility",
    "A/B Experimentation",
    "Motion Specs",
  ],
  improvementSuggestion: [
    "Quantify design system adoption: e.g. 'Scaled a multi-brand Figma token library across 14 product squads, cutting UI handoff time by 34%.'",
    "Replace passive phrasing ('Responsible for redesigning onboarding') with outcome-led action verbs ('Re-architected self-serve onboarding, lifting Day-7 activation by +18%').",
    "Surface ATS keywords naturally in your experience bullets: include 'WCAG AA', 'Design Tokens', and 'A/B testing' where applicable.",
    "Tighten the summary to 2 high-signal lines tailored to Senior Product Designer scope.",
  ],
  isDemo: true,
};

export const INITIAL_HISTORY: AnalysisResult[] = [
  DEMO_ANALYSIS,
  {
    id: "hist-frontend-eng",
    fileName: "Jordan_Lee_Frontend_Engineer.pdf",
    roleTitle: "Staff Frontend Engineer",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    matchScore: 82,
    keywordsScore: 79,
    clarityScore: 88,
    impactScore: 80,
    summary:
      "Solid React, TypeScript, and performance optimization track record. Adding Core Web Vitals numbers and micro-frontend architecture details will sharpen alignment.",
    matchingSkills: ["React", "TypeScript", "Vite", "Tailwind CSS", "CI/CD", "GraphQL"],
    missingSkills: ["Core Web Vitals", "WebAssembly", "Playwright E2E"],
    improvementSuggestion: [
      "Include concrete latency/bundle size reductions (e.g. 'Reduced initial JS bundle by 42% via route-level code splitting').",
      "Mention automated E2E test coverage metrics with Playwright or Cypress.",
    ],
    isDemo: true,
  },
];

export const TRUSTED_COMPANIES = [
  "Payoneer",
  "Adobe",
  "Microsoft",
  "Paypal",
  "Google",
  "Figma",
  "Apple",
  "Notion",
  "Amazon",
  "Stripe",
  "Canva",
];

export const TESTIMONIALS = [
  {
    quote:
      '"Got 3 interviews the week I reuploaded with the new edits. Fastest job search of my career."',
    name: "Zendaya R.",
    role: "Senior Manager",
    initial: "Z",
    avatarColor: "from-indigo-500 to-purple-500",
  },
  {
    quote:
      '"Finally a tool that doesn\'t just say \'add more keywords\'. The skill gap map is gold."',
    name: "Taylor K.",
    role: "Staff Designer",
    initial: "T",
    avatarColor: "from-cyan-400 to-blue-500",
  },
  {
    quote:
      '"Used it across 6 candidates on my team. The ATS score helped a lot."',
    name: "Elisa R.",
    role: "Team Lead QA",
    initial: "E",
    avatarColor: "from-sky-400 to-indigo-500",
  },
];
