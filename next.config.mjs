import { withBotId } from "botid/next/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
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
