import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Monorepo: pin the file-tracing root to this app. Without it, Vercel
  // can pick the parent workspace (yarn.lock at repo root) as the project
  // context and trip the "multiple lockfiles detected" warning.
  outputFileTracingRoot: __dirname,
  // Wallet adapter / anchor pull in some Node-only modules that we don't use
  // server-side; mark them external so the bundle doesn't try to resolve them.
  webpack: (config) => {
    config.externals = config.externals || [];
    if (Array.isArray(config.externals)) {
      config.externals.push("pino-pretty");
    }
    return config;
  },
};

export default nextConfig;
