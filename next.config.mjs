import { withBotId } from "botid/next/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Baseline hardening for every page. frame-ancestors (with the older
  // X-Frame-Options for old browsers) stops other sites framing the
  // contact form to trick a click. A full script CSP is left out on
  // purpose: it would have to allow Google Analytics, BotID, and Vercel,
  // and a wrong entry breaks them silently.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  // Town pages Devon dropped as too far from the North Shore (2026-12-23).
  // Permanent, so search engines move them to /areas instead of a 404.
  async redirects() {
    return ["framingham", "natick", "taunton"].map((town) => ({
      source: `/${town}-realtor`,
      destination: "/areas",
      permanent: true,
    }));
  },
};

// withBotId serves the BotID client script from this domain; without it
// the script 404s and protected requests never leave the browser.
export default withBotId(nextConfig);
