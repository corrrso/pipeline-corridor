import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/pipeline-corridor" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: isProd ? "/pipeline-corridor/" : "",
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
