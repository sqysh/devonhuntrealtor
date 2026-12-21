/**
 * Single source of truth for Devon's identity and contact details.
 * Search engines and AI assistants trust an agent more when name,
 * address, and phone match exactly everywhere, so the JSON-LD, the
 * footer, and the contact page all read from here.
 */
export const SITE_URL = "https://www.devonhuntrealtor.com";

export const DEVON = {
  id: `${SITE_URL}/#devon-hunt`,
  name: "Devon Hunt",
  jobTitle: "Realtor®, Accredited Buyer's Representative (ABR®)",
  phone: "+1-978-818-5303",
  phoneDisplay: "+1 (978) 818 5303",
  phoneHref: "tel:+19788185303",
  email: "devon@thepropernest.com",
  practicingSince: 2020,
  /** Massachusetts real estate license. */
  license: "9571707",
  image: `${SITE_URL}/images/devon-02.png`,
  office: {
    id: `${SITE_URL}/#the-proper-nest`,
    name: "The Proper Nest Real Estate",
    url: "https://www.thepropernest.com",
    // The brokerage's own line and Google Business Profile (5.0, 56
    // reviews as of 2026-12-21, several naming Devon). Matching them here
    // ties Devon to that listing, since Devon doesn't have one yet.
    phone: "+1-781-797-4020",
    googleMaps: "https://maps.google.com/?cid=2191524177544635139",
    streetAddress: "257 Washington St #3",
    addressLocality: "Marblehead",
    addressRegion: "MA",
    postalCode: "01945",
    addressCountry: "US",
    // From the US Census geocoder for the street address. "Near me"
    // answers rank agents by distance, so the office needs a map point.
    geo: { latitude: 42.501184, longitude: -70.855864 },
  },
} as const;

/**
 * Using the REALTOR® mark requires membership in the national and state
 * associations. Devon's local board isn't confirmed yet, so it's left out.
 */
export const MEMBERSHIPS = [
  "National Association of REALTORS®",
  "Massachusetts Association of REALTORS®",
] as const;

const { office } = DEVON;

export const ADDRESS_DISPLAY = `${office.streetAddress}, ${office.addressLocality}, ${office.addressRegion} ${office.postalCode}`;
export const MAPS_HREF = `https://maps.google.com/?q=${encodeURIComponent(ADDRESS_DISPLAY)}`;

export const SOCIAL_PROFILES = {
  facebook: "https://www.facebook.com/devondhunt",
  instagram: "https://www.instagram.com/devondhunt/",
} as const;

export const BROKERAGE_PROFILE =
  "https://www.thepropernest.com/realestate/agent/devon-hunt/";

/**
 * Profiles that confirm these are the same person across the web
 * (schema.org sameAs). Labels are for llms.txt and anywhere else they're
 * listed by name.
 */
export const PROFILE_LINKS = [
  { label: "The Proper Nest agent page", url: BROKERAGE_PROFILE },
  { label: "Zillow", url: "https://www.zillow.com/profile/Dhunt%20Realtor" },
  {
    label: "Realtor.com",
    url: "https://www.realtor.com/realestateagents/610cd8c0b29a2300120b3425",
  },
  {
    label: "Homes.com",
    url: "https://www.homes.com/real-estate-agents/devon-hatch/e32r88p/",
  },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/dhuntma" },
  { label: "Facebook", url: SOCIAL_PROFILES.facebook },
  { label: "Instagram", url: SOCIAL_PROFILES.instagram },
] as const;

export const DEVON_PROFILES: string[] = PROFILE_LINKS.map(({ url }) => url);

/**
 * Profiles where past clients can leave a public review. Reviews on
 * third-party sites count with Google and AI assistants; ones on this
 * site don't. Add Google first once Devon has a Business Profile.
 */
export const REVIEW_PROFILES = PROFILE_LINKS.filter(({ label }) =>
  ["Zillow", "Realtor.com"].includes(label),
);
