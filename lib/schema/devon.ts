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
  image: `${SITE_URL}/images/devon-02.png`,
  office: {
    id: `${SITE_URL}/#the-proper-nest`,
    name: "The Proper Nest Real Estate",
    streetAddress: "257 Washington St #3",
    addressLocality: "Marblehead",
    addressRegion: "MA",
    postalCode: "01945",
    addressCountry: "US",
  },
} as const;

const { office } = DEVON;

export const ADDRESS_DISPLAY = `${office.streetAddress}, ${office.addressLocality}, ${office.addressRegion} ${office.postalCode}`;
export const MAPS_HREF = `https://maps.google.com/?q=${encodeURIComponent(ADDRESS_DISPLAY)}`;

export const SOCIAL_PROFILES = {
  facebook: "https://www.facebook.com/devondhunt",
  instagram: "https://www.instagram.com/devondhunt/",
} as const;

/**
 * Profiles that confirm these are the same person across the web (schema.org
 * sameAs). Add Devon's Google Business Profile, Zillow, Realtor.com, Homes.com,
 * and LinkedIn URLs here as they're confirmed.
 */
export const DEVON_PROFILES: string[] = [
  SOCIAL_PROFILES.facebook,
  SOCIAL_PROFILES.instagram,
];
