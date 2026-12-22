/**
 * Not a Lighthouse audit, but it's what turns a good SEO score into
 * actual rich results, and it's what AI assistants read to learn who
 * Devon is and where Devon works. Render once in app/layout.tsx inside
 * <body>. Pages add their own nodes (ProfilePage, FAQPage) that point
 * back here by @id.
 */
import {
  DEVON,
  DEVON_PROFILES,
  MEMBERSHIPS,
  SITE_URL,
  MAPS_HREF,
} from "@/lib/schema/devon";
import { ALL_TOWNS } from "@/app/(public)/areas/_constants/areas.constants";

const { office } = DEVON;

const address = {
  "@type": "PostalAddress",
  streetAddress: office.streetAddress,
  addressLocality: office.addressLocality,
  addressRegion: office.addressRegion,
  postalCode: office.postalCode,
  addressCountry: office.addressCountry,
};

const geo = { "@type": "GeoCoordinates", ...office.geo };

const areaServed = [
  { "@type": "State", name: "Massachusetts" },
  {
    "@type": "Place",
    name: "North Shore of Boston",
    containedInPlace: { "@type": "State", name: "Massachusetts" },
  },
  ...ALL_TOWNS.map((town) => ({
    "@type": "City",
    name: `${town.name}, MA`,
    containedInPlace: { "@type": "State", name: "Massachusetts" },
  })),
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": DEVON.id,
      name: DEVON.name,
      jobTitle: DEVON.jobTitle,
      description: `Devon Hunt is a Realtor® and Accredited Buyer's Representative (ABR®) with ${office.name} in Marblehead, Massachusetts, helping buyers, sellers, and renters across Massachusetts since ${DEVON.practicingSince}, from Marblehead and the North Shore of Boston to Framingham, Natick, and Taunton.`,
      url: SITE_URL,
      image: DEVON.image,
      telephone: DEVON.phone,
      email: DEVON.email,
      address,
      geo,
      hasMap: MAPS_HREF,
      areaServed,
      worksFor: { "@id": office.id },
      memberOf: MEMBERSHIPS.map((name) => ({ "@type": "Organization", name })),
      knowsAbout: [
        "Massachusetts real estate",
        "North Shore of Boston real estate",
        "Marblehead real estate",
        "MetroWest Massachusetts real estate",
        "Framingham real estate",
        "Natick real estate",
        "Taunton real estate",
        "Buyer representation",
        "First-time home buyers",
        "Home selling",
        "Rentals",
        "Condos",
        "Multi-family homes",
        "Investment properties",
      ],
      knowsLanguage: "English",
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Accredited Buyer's Representative (ABR®)",
          credentialCategory: "certification",
          recognizedBy: {
            "@type": "Organization",
            name: "National Association of REALTORS\u00AE",
          },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "Massachusetts Real Estate License",
          credentialCategory: "professional license",
          identifier: DEVON.license,
          recognizedBy: {
            "@type": "GovernmentOrganization",
            name: "Massachusetts Board of Registration of Real Estate Brokers and Salespersons",
          },
        },
      ],
      sameAs: DEVON_PROFILES,
    },
    {
      "@type": "RealEstateOffice",
      "@id": office.id,
      name: office.name,
      url: office.url,
      address,
      geo,
      telephone: office.phone,
      hasMap: office.googleMaps,
      sameAs: [office.googleMaps],
      employee: { "@id": DEVON.id },
    },
    {
      // Tells Google what to call the site in search results.
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Devon Hunt — MA Realtor®",
      alternateName: [
        "Devon Hunt Realtor",
        "thedevonhunt.com",
        "devonhuntrealtor.com",
      ],
      url: SITE_URL,
      publisher: { "@id": DEVON.id },
    },
  ],
};

/** JSON.stringify doesn't escape `<`, so a stray `</script>` could end the tag. */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/** With no props it renders the site-wide graph; pages pass their own node. */
export default function JsonLd({ schema: data = schema }: { schema?: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd(data) }}
    />
  );
}
