import type { NextConfig } from "next";

// Headers safe in both dev and production — none of these restrict script
// execution, so they can't interfere with dev-mode tooling.
const baseSecurityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

// Content-Security-Policy is production-only: next dev's HMR runtime needs
// 'unsafe-eval'. script-src needs 'unsafe-inline' because Next.js's App
// Router streams RSC payloads via inline <script> tags on every page —
// confirmed by inspecting a production build's HTML. A stricter,
// nonce-based CSP is possible, but Next.js requires switching every page to
// fully dynamic (per-request) rendering to support it, which would remove
// static generation and CDN caching across this otherwise fully static
// site — not a trade worth making here. 'unsafe-inline' still blocks
// loading scripts from any other origin, which is the realistic threat for
// a site with no user input, forms, or database.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders =
  process.env.NODE_ENV === "production"
    ? [
        ...baseSecurityHeaders,
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
      ]
    : baseSecurityHeaders;

const nextConfig: NextConfig = {
  // Prevent `next dev` from writing/appending a generated agent-rules block
  // into this repo's CLAUDE.md, which is a real, hand-maintained project file.
  agentRules: false,
  // Hide the Next.js dev-mode corner badge. Dev-only — it never appears in
  // a production build regardless, but this keeps local preview clean too.
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
