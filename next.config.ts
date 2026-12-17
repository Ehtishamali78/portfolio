import type { NextConfig } from "next";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repositoryName =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "portfolio";

const nextConfig: NextConfig = {
  output: "export",
  ...(isGitHubActions
    ? {
        basePath: `/${repositoryName}`,
        assetPrefix: `/${repositoryName}/`,
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
