import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  assetPrefix: process.env.ASSET_PREFIX || "",
  experimental: {
    turbo: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
    },
  },
  env: {
    NEXT_PUBLIC_USERS_API_URL: process.env.NEXT_PUBLIC_USERS_API_URL,
    NEXT_PUBLIC_TABLOID_API_URL: process.env.NEXT_PUBLIC_TABLOID_API_URL,
  },
  webpack(config) {
    config.resolve.alias["@"] = path.resolve(__dirname, "src")
    return config
  },
}

export default nextConfig

