import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ContactMeBtn from "@/components/_shared/ContactMeBtn";
import FaqSection from "@/components/_shared/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { DEVON, SITE_URL } from "@/lib/schema/devon";
import { GUIDES, SELLING_GUIDE, type Guide } from "./guides.constants";
import { CALCULATOR_LINK } from "./guide-links";

const subheading =
  "text-xs font-semibold uppercase tracking-[0.28em] text-subtle-foreground";

const crumbLink =
  "rounded-control transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const inlineLink =
  "rounded-control underline decoration-rule decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-primary-accessible focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

/**
 * Article schema credits Devon as the author, which is what lets an
 * assistant that quotes the guide name Devon as its source.
 */
const guideSchema = (guide: Guide) => {
  const url = `${SITE_URL}${guide.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        image: DEVON.image,
        dateModified: guide.updated,
        author: { "@id": DEVON.id },
        publisher: { "@id": DEVON.id },
        about: { "@type": "State", name: "Massachusetts" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          { "@type": "ListItem", position: 3, name: guide.label, item: url },
        ],
      },
    ],
  };
};

export default function GuidePage({ guide }: { guide: Guide }) {
  const otherGuide = GUIDES.find(({ path }) => path !== guide.path);

  return (
    <div className="bg-background">
      <JsonLd schema={guideSchema(guide)} />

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
              <Link href="/services" className={crumbLink}>
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="text-foreground">
              {guide.label}
            </li>
          </ol>
        </nav>

        <h1 className="mt-7 max-w-[16ch] text-[clamp(2.25rem,7vw,4.75rem)] font-medium uppercase leading-[0.9] tracking-tight text-foreground">
          {guide.heading}
        </h1>

        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
          {guide.intro}
        </p>
      </header>

      <section
        aria-labelledby="steps-heading"
        className="shell grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="steps-heading" className={`${subheading} md:col-span-4`}>
          Step by step
        </h2>
        <ol className="border-b border-border md:col-span-8">
          {guide.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-border py-6 md:py-7"
            >
              <span
                aria-hidden="true"
                className="text-sm font-semibold tabular-nums text-primary-accessible"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-medium leading-snug text-foreground md:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="rules-heading"
        className="shell mt-16 grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="rules-heading" className={`${subheading} md:col-span-4`}>
          {guide.rules.title}
        </h2>
        <dl className="border-b border-border md:col-span-8">
          {guide.rules.items.map(({ term, detail }) => (
            <div key={term} className="border-t border-border py-5">
              <dt className="font-medium text-foreground">{term}</dt>
              <dd className="mt-2 max-w-[62ch] text-base leading-relaxed text-muted-foreground">
                {detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="costs-heading"
        className="shell mt-16 grid grid-cols-1 gap-y-6 border-t border-border pt-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:pt-16"
      >
        <h2 id="costs-heading" className={`${subheading} md:col-span-4`}>
          {guide.costs.title}
        </h2>
        <div className="md:col-span-8">
          <p className="max-w-[62ch] text-base leading-relaxed text-foreground">
            {guide.costs.intro}
          </p>
          <ul className="mt-6 border-b border-border">
            {guide.costs.items.map((item) => (
              <li
                key={item}
                className="border-t border-border py-4 text-base leading-relaxed text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {guide === SELLING_GUIDE && (
        <div className="shell mt-10">
          <p className="max-w-[62ch] text-base leading-relaxed text-foreground">
            Want the numbers for your sale?{" "}
            <Link href={CALCULATOR_LINK.path} className={inlineLink}>
              Work out your deed excise tax and estimated proceeds
            </Link>
            .
          </p>
        </div>
      )}

      <FaqSection
        title="Common questions"
        faqs={guide.faqs}
        className="mt-16 md:mt-20"
      />

      <div className="shell mt-10">
        <p className="max-w-[80ch] text-sm leading-relaxed text-subtle-foreground">
          This guide is general information, not legal or tax advice. Rules and
          costs change, so talk with a Massachusetts real estate attorney about
          your situation.
          {otherGuide && (
            <>
              {" "}
              See also the{" "}
              <Link href={otherGuide.path} className={inlineLink}>
                {otherGuide.label.toLowerCase()}
              </Link>
              .
            </>
          )}
        </p>
      </div>

      <section aria-labelledby="guide-cta" className="shell my-20 md:my-28">
        <div className="border-l-2 border-rule py-2 pl-6 md:pl-8">
          <h2
            id="guide-cta"
            className="text-2xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-3xl"
          >
            Rather have someone walk you through it?
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
            That&rsquo;s the job. Tell me where you are in the process and
            I&rsquo;ll tell you what comes next, whether or not we end up
            working together.
          </p>
          <div className="mt-8">
            <ContactMeBtn />
          </div>
        </div>
      </section>
    </div>
  );
}
