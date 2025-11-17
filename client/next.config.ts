import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // cho phép bất kỳ hostname https
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "**", // cho phép bất kỳ hostname http
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
