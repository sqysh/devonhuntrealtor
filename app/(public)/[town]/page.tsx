import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import ContactMeBtn from "@/components/_shared/ContactMeBtn";
import FaqSection from "@/components/_shared/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { townFaqs } from "@/lib/schema/faq";
import { SITE_URL } from "@/lib/schema/devon";
import { TOWN_PAGES, findTownPage } from "./_constants/town-guides.constants";

type Props = { params: Promise<{ town: string }> };

// Pre-render every town at build time — /marblehead-realtor, /salem-realtor,
// etc. — and 404 anything else rather than rendering it on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return TOWN_PAGES.map(({ slug }) => ({ town: `${slug}-realtor` }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const town = findTownPage((await params).town);
  if (!town) return {};

  return pageMetadata({
    path: town.path,
    title: `${town.name} Real Estate Agent`,
    description: `Looking for a ${town.name}, MA Realtor®? Devon Hunt, an Accredited Buyer's Representative with The Proper Nest Real Estate in Marblehead, helps buyers, sellers, and renters in ${town.name} and across Massachusetts.`,
  });
}

const subheading =
  "text-xs font-semibold uppercase tracking-[0.28em] text-subtle-foreground";

const crumbLink =
  "rounded-control transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default async function TownPage({ params }: Props) {
  const town = findTownPage((await params).town);
  if (!town) notFound();

  const { name, blurb, guide } = town;
  const pagePaths = new Map(TOWN_PAGES.map((t) => [t.name, t.path]));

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
        name: `${name} Realtor`,
        item: `${SITE_URL}${town.path}`,
      },
    ],
  };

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
              {name}
            </li>
          </ol>
        </nav>

        <h1 className="mt-7 text-[clamp(2.5rem,8vw,5.5rem)] font-medium uppercase leading-[0.88] tracking-tight text-foreground">
          {name} <span className="block">Realtor&reg;</span>
        </h1>

        {blurb && (
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            {blurb}
          </p>
        )}
      </header>

      <section
        aria-labelledby="living-heading"
        className="shell grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="living-heading" className={`${subheading} md:col-span-4`}>
          Living in {name}
        </h2>
        <p className="max-w-[62ch] text-base leading-relaxed text-foreground md:col-span-8 md:text-lg">
          {guide.living}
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
          {guide.homes.map((home) => (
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
          {guide.commute}
        </p>
      </section>

      <section
        aria-labelledby="nearby-heading"
        className="shell mt-16 grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="nearby-heading" className={`${subheading} md:col-span-4`}>
          Also nearby
        </h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-8">
          {guide.nearby.map((nearby) => {
            const path = pagePaths.get(nearby);
            return (
              <li key={nearby} className="text-base text-muted-foreground">
                {path ? (
                  <Link
                    href={path}
                    className={`${crumbLink} font-semibold text-foreground underline decoration-rule decoration-2 underline-offset-4`}
                  >
                    {nearby}
                  </Link>
                ) : (
                  nearby
                )}
              </li>
            );
          })}
          {town.region === "north-shore" && (
            <li>
              <Link
                href="/north-shore-realtor"
                className={`${crumbLink} text-base font-semibold text-foreground underline decoration-rule decoration-2 underline-offset-4`}
              >
                All of the North Shore
              </Link>
            </li>
          )}
          <li>
            <Link
              href="/areas"
              className={`${crumbLink} text-base font-semibold text-foreground underline decoration-rule decoration-2 underline-offset-4`}
            >
              All areas served
            </Link>
          </li>
        </ul>
      </section>

      <FaqSection
        title={`Working with Devon in ${name}`}
        faqs={townFaqs(town)}
        className="mt-16 md:mt-20"
      />

      <section aria-labelledby="town-cta" className="shell my-20 md:my-28">
        <div className="border-l-2 border-rule py-2 pl-6 md:pl-8">
          <h2
            id="town-cta"
            className="text-2xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-3xl"
          >
            Buying or selling in {name}?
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
