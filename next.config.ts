import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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
      { source: "/case-study/", destination: "/projects/", permanent: true },
      {
        source: "/investors/name-change/",
        destination: "/investors/#investor-documents-title",
        permanent: true,
      },
      ...[
        ["electrical", "industrial-electrical-contractors-in-india"],
        ["electrician-services-in-gurgaon", "industrial-electrical-contractors-in-india"],
        ["ac-installation-services-in-gurgaon", "air-conditioning-contractor-in-india"],
        ["air-conditioning", "air-conditioning-contractor-in-india"],
        ["firefighting", "industrial-fire-fighting-contractors-in-india"],
        ["hvac", "hvac-company-in-india"],
        ["mepf", "mepf-contractor-in-india"],
      ].map(([alias, original]) => ({
        source: `/services/${alias}/`,
        destination: `/services/${original}/`,
        permanent: true,
      })),
      // Projects is now the canonical project-discovery route. Query strings
      // pass through so old filtered links continue to work.
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/track-record", destination: "/projects", permanent: true },
      {
        source: "/services/hvac-company-in-gurgaon/:path*",
        destination: "/services/hvac-company-in-india/:path*/",
        permanent: true,
      },
      {
        source: "/services/fire-fighting-contractors-in-gurgaon/:path*",
        destination:
          "/services/industrial-fire-fighting-contractors-in-india/:path*/",
        permanent: true,
      },
      {
        source: "/services/electrical-contractors-in-gurgaon/:path*",
        destination:
          "/services/industrial-electrical-contractors-in-india/:path*/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
