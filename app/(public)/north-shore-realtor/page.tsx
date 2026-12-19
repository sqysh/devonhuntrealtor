import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import ContactMeBtn from "@/components/_shared/ContactMeBtn";
import FaqSection from "@/components/_shared/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { NORTH_SHORE_FAQS } from "@/lib/schema/faq";
import { SITE_URL } from "@/lib/schema/devon";
import { TOWNS_BY_REGION } from "@/app/(public)/areas/_constants/areas.constants";
import { TOWN_PAGES } from "@/app/(public)/[town]/_constants/town-guides.constants";

/**
 * The region-level page for "realtor on the North Shore of Boston"
 * searches. A static route, so it wins over the [town] segment.
 */
const PATH = "/north-shore-realtor";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "North Shore of Boston Real Estate Agent",
  description:
    "Looking for a North Shore of Boston Realtor®? Devon Hunt of The Proper Nest Real Estate in Marblehead helps buyers, sellers, and renters from Lynn and Swampscott to Salem, Beverly, Cape Ann, and Newburyport.",
});

const NORTH_SHORE_REGIONS = ["north-shore", "cape-ann", "merrimack"];

const featuredTowns = TOWN_PAGES.filter(
  (town) => town.region === "north-shore",
);
const otherTowns = TOWNS_BY_REGION.filter(({ region }) =>
  NORTH_SHORE_REGIONS.includes(region),
);

const homes = [
  "Antique colonials and Federal-era homes in Marblehead, Salem, and Newburyport",
  "Waterfront and water-view homes from Nahant and Swampscott to Gloucester and Rockport",
  "Two- and three-family homes in Lynn, Salem, Peabody, and Beverly",
  "Capes, ranches, and colonials in Peabody, Danvers, Saugus, and Lynnfield",
  "Larger colonials with land in Topsfield, Boxford, and Hamilton",
  "Condos and townhouses in downtown Salem, Beverly, and Lynn",
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Areas served",
      item: `${SITE_URL}/areas`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "North Shore Realtor",
      item: `${SITE_URL}${PATH}`,
    },
  ],
};

const subheading =
  "text-xs font-semibold uppercase tracking-[0.28em] text-subtle-foreground";

const crumbLink =
  "rounded-control transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function NorthShorePage() {
  return (
    <div className="bg-background">
      <JsonLd schema={breadcrumbSchema} />

      <header className="shell pb-12 pt-20 md:pb-16 md:pt-28 lg:pt-36 short:pb-8 short:pt-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <li>
              <Link href="/" className={crumbLink}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li>
              <Link href="/areas" className={crumbLink}>
                Areas served
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="text-foreground">
              North Shore
            </li>
          </ol>
        </nav>

        <h1 className="mt-7 text-[clamp(2.5rem,8vw,5.5rem)] font-medium uppercase leading-[0.88] tracking-tight text-foreground">
          North Shore <span className="block">Realtor&reg;</span>
        </h1>

        <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          I&rsquo;m based in Marblehead and work in every town on the North
          Shore of Boston, from Lynn and Swampscott up to Cape Ann and
          Newburyport.
        </p>
      </header>

      <section
        aria-labelledby="living-heading"
        className="shell grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="living-heading" className={`${subheading} md:col-span-4`}>
          Living on the North Shore
        </h2>
        <p className="max-w-[62ch] text-base leading-relaxed text-foreground md:col-span-8 md:text-lg">
          The North Shore runs up the coast from Boston through Essex County:
          the old seaport cities of Lynn, Salem, and Beverly, the harbor towns
          of Marblehead and Swampscott, the fishing harbors and beaches of Cape
          Ann, and quieter inland towns like Topsfield, Boxford, and Hamilton.
          Each town is its own market, and prices can change a lot from one
          town line to the next.
        </p>
      </section>

      <section
        aria-labelledby="homes-heading"
        className="shell mt-16 grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="homes-heading" className={`${subheading} md:col-span-4`}>
          Homes you&rsquo;ll find
        </h2>
        <ul className="border-b border-border md:col-span-8">
          {homes.map((home) => (
            <li
              key={home}
              className="border-t border-border py-4 text-base leading-relaxed text-muted-foreground"
            >
              {home}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="commute-heading"
        className="shell mt-16 grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="commute-heading" className={`${subheading} md:col-span-4`}>
          Getting to Boston
        </h2>
        <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground md:col-span-8">
          The Newburyport/Rockport commuter rail line runs from North Station
          through Lynn, Swampscott, Salem, and Beverly, then splits toward
          Gloucester and Rockport or Ipswich and Newburyport. The Blue Line
          ends at Wonderland in Revere, and Route 1, Route 128, and I-95 carry
          most of the driving.
        </p>
      </section>

      <section
        aria-labelledby="featured-heading"
        className="shell mt-16 border-t border-border pt-12 md:mt-20 md:pt-16"
      >
        <h2 id="featured-heading" className={subheading}>
          North Shore towns I know best
        </h2>

        <ul className="mt-8 border-b border-border">
          {featuredTowns.map((town) => (
            <li
              key={town.slug}
              className="grid grid-cols-1 gap-2 border-t border-border py-6 md:grid-cols-12 md:gap-8 md:py-7"
            >
              <h3 className="text-xl font-medium uppercase leading-tight tracking-tight text-foreground md:col-span-4 lg:text-2xl">
                <Link
                  href={town.path}
                  className="rounded-control underline decoration-rule decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-primary-accessible focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {town.name}
                </Link>
              </h3>
              {town.blurb && (
                <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground md:col-span-8">
                  {town.blurb}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="regions-heading"
        className="shell mt-16 border-t border-border pt-12 md:mt-20 md:pt-16"
      >
        <h2 id="regions-heading" className={subheading}>
          Also serving
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {otherTowns.map(({ region, label, towns }) => (
            <div key={region}>
              <h3 className="border-b-2 border-rule pb-3 text-sm font-bold uppercase tracking-[0.12em] text-foreground">
                {label}
              </h3>
              <ul>
                {towns.map((town) => (
                  <li
                    key={town.slug}
                    className="border-b border-border py-3 text-sm text-muted-foreground"
                  >
                    {town.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FaqSection
        title="Working with Devon on the North Shore"
        faqs={NORTH_SHORE_FAQS}
        className="mt-16 md:mt-20"
      />

      <section aria-labelledby="north-shore-cta" className="shell my-20 md:my-28">
        <div className="border-l-2 border-rule py-2 pl-6 md:pl-8">
          <h2
            id="north-shore-cta"
            className="text-2xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-3xl"
          >
            Buying or selling on the North Shore?
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
            No pitch, no pressure &mdash; just a conversation about what
            you&rsquo;re trying to do and whether I&rsquo;m the right person to
            help you do it.
          </p>
          <div className="mt-8">
            <ContactMeBtn />
          </div>
        </div>
      </section>
    </div>
  );
}
