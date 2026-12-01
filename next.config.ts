import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Projects is now the canonical project-discovery route. Query strings
      // pass through so old filtered links continue to work.
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/track-record", destination: "/projects", permanent: true },
      {
        source: "/services/hvac-company-in-india",
        destination: "/services/hvac-company-in-gurgaon",
        permanent: true,
      },
      {
        source: "/services/industrial-fire-fighting-contractors-in-india",
        destination: "/services/fire-fighting-contractors-in-gurgaon",
        permanent: true,
      },
      {
        source: "/services/air-conditioning-contractor-in-india",
        destination: "/services/hvac-company-in-gurgaon",
        permanent: true,
      },
      {
        source: "/services/industrial-electrical-contractors-in-india",
        destination: "/services/electrical-contractors-in-gurgaon",
        permanent: true,
      },
      {
        source: "/services/mepf-contractor-in-india",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
