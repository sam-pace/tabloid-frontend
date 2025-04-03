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
  webpack(config) {
    config.resolve.alias["@"] = path.resolve(__dirname, "src")
    return config
  },
}

export default nextConfig

