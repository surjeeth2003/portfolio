/**
 * Foundational site metadata used by layout/metadata APIs.
 * Expand as later milestones introduce SEO, Open Graph, and contact content.
 */

export const siteConfig = {
  name: "Surjeeth R",
  role: "Backend-leaning Full-Stack Engineer",
  location: "Bengaluru, India",
  // Falls back to localhost in dev; set NEXT_PUBLIC_SITE_URL in production so
  // Open Graph/Twitter image URLs resolve to the real domain. Canonical URLs,
  // sitemap, and robots configuration are handled in the SEO milestone.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const socialLinks = {
  email: "surjeethravi@gmail.com",
  linkedin: "https://www.linkedin.com/in/surjeeth-ravikumar-68517225a/",
  github: "https://github.com/surjeeth2003",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
];
