import { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
        port: "", // leave empty for default
        pathname: "/**", // allow all paths
      },
    ],
  },
};

export default nextConfig;
