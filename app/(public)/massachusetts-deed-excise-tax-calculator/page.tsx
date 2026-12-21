import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import ContactMeBtn from "@/components/_shared/ContactMeBtn";
import FaqSection from "@/components/_shared/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { DEVON, SITE_URL } from "@/lib/schema/devon";
import type { Faq } from "@/lib/schema/faq";
import { deedExcise } from "@/lib/utils/deed-excise.utils";
import { SELLING_GUIDE_LINK } from "@/app/(public)/_guides/guide-links";
import SellerCalculator from "./_components/SellerCalculator";

/**
 * A tool people search for by name ("Massachusetts deed excise tax
 * calculator") and link to, which plain pages rarely get. Only the excise
 * is computed from law; every other cost is the visitor's own number, so
 * the page never guesses at typical fees.
 */
const PATH = "/massachusetts-deed-excise-tax-calculator";
const TITLE = "Massachusetts Deed Excise Tax & Seller Proceeds Calculator";

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description:
    "Calculate the Massachusetts deed excise tax ($4.56 per $1,000) on your home sale and estimate what you'll walk away with after commission, attorney fees, and your mortgage payoff.",
});

const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });

const FAQS: Faq[] = [
  {
    question: "How is the Massachusetts deed excise tax calculated?",
    answer:
      "The deed excise is $2.00 for every $500 of the sale price, or fraction of $500, plus a 14% surtax, which comes to $2.28 per $500, or $4.56 per $1,000. Barnstable County (Cape Cod) uses a lower rate.",
  },
  {
    question: "Who pays the deed excise tax in Massachusetts?",
    answer:
      "The seller, by custom and in the standard Purchase and Sale Agreement. It's paid at closing when the deed is recorded at the Registry of Deeds.",
  },
  {
    question:
      "How much is the deed excise tax on a $500,000 house in Massachusetts?",
    answer: `${usd(deedExcise(500000))} outside Barnstable County. On a $700,000 sale it's ${usd(deedExcise(700000))}, and on a $1,000,000 sale it's ${usd(deedExcise(1000000))}.`,
  },
  {
    question: "What other costs do sellers pay at closing in Massachusetts?",
    answer:
      "Usually the real estate commission, your attorney's fee, the smoke and carbon monoxide inspection, a Title 5 septic inspection if the home has a septic system, your mortgage payoff, and prorated property taxes or condo fees.",
  },
  {
    question: "Can Devon Hunt help me figure out what I'd net from selling?",
    answer: `Yes. Devon prepares a market analysis to price your home and walks through every cost before you list. Call ${DEVON.phoneDisplay} or email ${DEVON.email}.`,
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}${PATH}#calculator`,
      name: TITLE,
      url: `${SITE_URL}${PATH}`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      author: { "@id": DEVON.id },
      areaServed: { "@type": "State", name: "Massachusetts" },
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
        {
          "@type": "ListItem",
          position: 3,
          name: "Seller calculator",
          item: `${SITE_URL}${PATH}`,
        },
      ],
    },
  ],
};

const crumbLink =
  "rounded-control transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const inlineLink =
  "rounded-control underline decoration-rule decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-primary-accessible focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function DeedExciseCalculatorPage() {
  return (
    <div className="bg-background">
      <JsonLd schema={schema} />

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
              Seller calculator
            </li>
          </ol>
        </nav>

        <h1 className="mt-7 max-w-[18ch] text-[clamp(2.25rem,7vw,4.75rem)] font-medium uppercase leading-[0.9] tracking-tight text-foreground">
          What you&rsquo;ll net from selling
        </h1>

        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
          Enter your sale price to see the Massachusetts deed excise tax, then
          add your own costs to estimate what you&rsquo;ll walk away with.
        </p>
      </header>

      <section
        aria-label="Calculator"
        className="shell border-t border-border pt-12 md:pt-16"
      >
        <SellerCalculator />

        <p className="mt-10 max-w-[80ch] text-sm leading-relaxed text-subtle-foreground">
          An estimate, not legal or tax advice. It leaves out prorated taxes,
          fuel adjustments, and capital gains, and the excise rate here
          doesn&rsquo;t apply in Barnstable County. Your attorney&rsquo;s
          settlement statement has the final numbers. For the whole process, see
          the{" "}
          <Link href={SELLING_GUIDE_LINK.path} className={inlineLink}>
            {SELLING_GUIDE_LINK.label.toLowerCase()}
          </Link>
          .
        </p>
      </section>

      <FaqSection
        title="Common questions"
        faqs={FAQS}
        className="mt-16 md:mt-20"
      />

      <section
        aria-labelledby="calculator-cta"
        className="shell my-20 md:my-28"
      >
        <div className="border-l-2 border-rule py-2 pl-6 md:pl-8">
          <h2
            id="calculator-cta"
            className="text-2xl font-medium uppercase leading-tight tracking-tight text-foreground md:text-3xl"
          >
            Want a real number for your home?
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
            The price is the biggest line on this page. I&rsquo;ll pull what
            similar homes near you actually sold for and give you a range you
            can plan around.
          </p>
          <div className="mt-8">
            <ContactMeBtn />
          </div>
        </div>
      </section>
    </div>
  );
}
