import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/check",
        destination: "/vin-check",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.deductmyride.com" }],
        destination: "https://deductmyride.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    // HSTS is already sent by Vercel (max-age=63072000), so it is not
    // duplicated here. The CSP below is deliberately pragmatic: 'self'
    // plus the inline scripts Next.js hydration and Vercel Analytics
    // require — strict nonce-based CSP is not compatible with the
    // prerendered static pages this site ships.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
