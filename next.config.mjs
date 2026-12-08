import { withBotId } from "botid/next/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
    ],
  },
};

// withBotId serves the BotID client script from this domain; without it
// the script 404s and protected requests never leave the browser.
export default withBotId(nextConfig);
