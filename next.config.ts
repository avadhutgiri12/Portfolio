import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/business/notes", destination: "/notes", permanent: true }];
  },
};

export default nextConfig;
