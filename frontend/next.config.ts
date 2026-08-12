import type { NextConfig } from "next";

const securityHeaders = [
  // Prevent clickjacking — disallow this site being embedded in an iframe
  { key: "X-Frame-Options", value: "DENY" },
  // Stop browsers from MIME-sniffing the content type
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Only send the origin in the Referer header (no full path)
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Disable access to sensitive browser features that are not needed
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Upgrade HTTP connections to HTTPS (30 days, include subdomains)
  {
    key: "Strict-Transport-Security",
    value: "max-age=2592000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Google profile pictures served from NextAuth sessions
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        // Unsplash — hero background and College Explorer imagery
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Clearbit logos — FloatingCollegeMarquee college marks
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
    ],
  },

  async headers() {
    return [
      {
        // Apply security headers to every route
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
