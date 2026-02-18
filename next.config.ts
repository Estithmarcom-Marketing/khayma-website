import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  productionBrowserSourceMaps: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api-khayma.estithmarcom-marketing.com",
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: "api.alkhimah.com",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;