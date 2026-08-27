/**
 * Foundational site metadata used by layout/metadata APIs.
 * Expand as later milestones introduce SEO, Open Graph, and contact content.
 */

export const siteConfig = {
  name: "Surjeeth R",
  role: "Backend-leaning Full-Stack Engineer",
} as const;

// TODO: introduce a configurable production site URL (env-based) in the SEO milestone.

export type NavLink = {
  label: string;
  href: string;
};

// Routes are defined per the approved V1 site architecture. Pages for these
// routes are built out in later milestones (3-6); the nav reflects the full
// intended structure ahead of that content landing.
export const navLinks: NavLink[] = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
];
