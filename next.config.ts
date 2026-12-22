import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      ...["repair", "residential", "commercial", "builds-remodels", "handy-man", "inspection", "turnover-prep"].map(route => ({ source: "/" + route, destination: "/services", permanent: false })),
      { source: "/work-with-us/:path*", destination: "/contact", permanent: false },
    ];
  },
};
export default nextConfig;
