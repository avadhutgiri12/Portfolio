import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/work", destination: "/?station=monitor", permanent: false },
      { source: "/academics", destination: "/?station=wall", permanent: false },
      { source: "/notes", destination: "/?station=notice&open=notes", permanent: false },
      { source: "/business/notes", destination: "/?station=notice&open=notes", permanent: false },
      { source: "/services", destination: "/?station=monitor&folder=services", permanent: false },
      { source: "/hire", destination: "/?station=monitor&folder=services", permanent: false },
      { source: "/business", destination: "/?station=monitor&folder=services", permanent: false },
      { source: "/business/services", destination: "/?station=monitor&folder=services", permanent: false },
      { source: "/business/pricing", destination: "/?station=monitor&folder=services", permanent: false },
      { source: "/contact", destination: "/?station=console", permanent: false },
    ];
  },
};

export default nextConfig;
