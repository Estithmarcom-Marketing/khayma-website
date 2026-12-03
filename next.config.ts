import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";

// Extra image hosts per environment, injected at build time (comma-separated hostnames)
// e.g. NEXT_PUBLIC_IMAGE_HOSTS=test-khayma-api.estithmarcom.com
const extraImageHosts = (process.env.NEXT_PUBLIC_IMAGE_HOSTS || "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  // standalone only for the test-server Docker build (NEXT_OUTPUT set in Dockerfile);
  // Hostinger (production) uses the default Next.js output
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  reactCompiler: true,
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
      ...extraImageHosts.map((hostname) => ({
        protocol: "https" as const,
        hostname,
        pathname: "/storage/**",
      })),
    ],
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "estithmaracom",

  project: "alkhimah",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
