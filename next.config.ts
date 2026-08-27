import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent `next dev` from writing/appending a generated agent-rules block
  // into this repo's CLAUDE.md, which is a real, hand-maintained project file.
  agentRules: false,
};

export default nextConfig;
