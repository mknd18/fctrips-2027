import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Agent rules live in /AGENT.md and /context. Without these two lines,
  // `next dev` writes its own AGENTS.md into this folder.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    // Next.js 16 only serves quality 75 unless others are listed here.
    // Add any new <Image quality={...}> value to this list.
    qualities: [75, 80, 100],
  },
  async redirects() {
    return [
      {
        source: "/package/canton-fair-2025",
        destination: "/package/canton-fair",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
