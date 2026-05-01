import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.cursorboston.com", pathname: "/**" },
      { protocol: "https", hostname: "cursorboston.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
