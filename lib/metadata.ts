import type { Metadata, Viewport } from "next";

const SITE_URL = "https://www.devonhuntrealtor.com";
const NAME = "Devon Hunt";
const TITLE = "Devon Hunt — North Shore & Massachusetts Realtor\u00AE in Marblehead";
const DESCRIPTION =
  "Devon Hunt, Accredited Buyer's Representative with The Proper Nest Real Estate. Helping buyers, sellers, and renters on the North Shore of Boston and across Massachusetts since 2020.";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: TITLE,
    // Every other page supplies only its own name.
    template: `%s — ${NAME}, MA Realtor\u00AE`,
  },
  description: DESCRIPTION,
  applicationName: "Devon Hunt Realtor",
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: "The Proper Nest Real Estate",
  category: "real estate",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    siteName: "Devon Hunt — MA Realtor\u00AE",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    // Resolved from app/opengraph-image.jpg — see notes.
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },

  manifest: "/manifest.webmanifest",

  // Phone numbers should stay tappable; only email/address autolinking off.
  formatDetection: {
    telephone: true,
    email: false,
    address: false,
  },

  other: { "fb:app_id": "583844026116727" },
};

/**
 * Per-page metadata. Each page needs its own canonical and og:url; a
 * canonical set here in the root would be inherited by every page and
 * tell search engines they're all copies of the home page.
 *
 * openGraph is replaced, not merged, when a page sets it, so the shared
 * fields are spread back in. That also drops the app/opengraph-image.jpg
 * and app/twitter-image.jpg file conventions, so the images are named here.
 */
const SHARE_IMAGE = {
  width: 1200,
  height: 630,
  alt: "Devon Hunt, Massachusetts Realtor\u00AE",
};

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const ogTitle = title ? `${title} — ${NAME}, MA Realtor\u00AE` : TITLE;

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      ...siteMetadata.openGraph,
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      title: ogTitle,
      description,
      images: [{ url: "/opengraph-image.jpg", ...SHARE_IMAGE }],
    },
    twitter: {
      ...siteMetadata.twitter,
      title: ogTitle,
      description,
      images: [{ url: "/twitter-image.jpg", ...SHARE_IMAGE }],
    },
  };
}

/**
 * themeColor and colorScheme belong on `viewport`, not `metadata` —
 * Next 14 moved them and warns at build time if they're in the wrong place.
 *
 * Note there is no maximumScale or userScalable here on purpose: setting
 * either fails the Lighthouse accessibility audit for blocking zoom.
 */
export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0e" },
  ],
};
