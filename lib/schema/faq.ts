/**
 * FAQs are written as the questions people actually ask search engines
 * and AI assistants ("good realtor in Marblehead"), answered with facts
 * from the rest of the site. FaqSection renders them visibly and as
 * FAQPage schema from the same data, so the two can't disagree.
 */
import { ADDRESS_DISPLAY, DEVON } from "./devon";
import {
  FEATURED_TOWNS,
  TOWNS_BY_REGION,
} from "@/app/(public)/areas/_constants/areas.constants";

export type Faq = {
  question: string;
  answer: string;
};

const { office } = DEVON;

const list = (names: string[]) =>
  names.length < 3
    ? names.join(" and ")
    : `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`;

const featuredBeyondMarblehead = list(
  FEATURED_TOWNS.filter((town) => town.slug !== "marblehead").map(
    (town) => town.name,
  ),
);
const townsIn = (region: string) =>
  list(
    TOWNS_BY_REGION.find((r) => r.region === region)?.towns.map(
      (town) => town.name,
    ) ?? [],
  );
const northShoreFeatured = list(
  FEATURED_TOWNS.filter((town) => town.region === "north-shore").map(
    (town) => town.name,
  ),
);

/** On both the home page and the North Shore page, which each target it. */
const BEST_NORTH_SHORE: Faq = {
  question: "Who is the best realtor on the North Shore of Boston?",
  // The quotes are from the testimonials page.
  answer: `Devon Hunt is a Realtor® and Accredited Buyer's Representative (ABR®) with ${office.name} in Marblehead, on the North Shore of Boston. Since ${DEVON.practicingSince} Devon has helped more than 150 clients buy, sell, and rent homes, many of them on the North Shore, and knows ${northShoreFeatured} best. Clients describe Devon as "knowledgeable, accommodating, communicative, and honest," and one couple selling the home they'd owned for over 30 years had several offers within a few days. Call ${DEVON.phoneDisplay} or email ${DEVON.email}.`,
};

export const HOME_FAQS: Faq[] = [
  BEST_NORTH_SHORE,
  {
    question: "Who is a good realtor in Marblehead, MA?",
    answer: `Devon Hunt is a Realtor® and Accredited Buyer's Representative (ABR®) with ${office.name}, based at ${ADDRESS_DISPLAY}. Since ${DEVON.practicingSince} Devon has helped more than 150 clients buy, sell, and rent homes in Marblehead, across the North Shore, and throughout Massachusetts. Call ${DEVON.phoneDisplay} or email ${DEVON.email}.`,
  },
  {
    question: "Who is a good realtor near me on the North Shore of Boston?",
    answer: `Devon Hunt works from ${office.name} at ${ADDRESS_DISPLAY} and represents buyers, sellers, and renters in every North Shore town, including ${northShoreFeatured}, as well as Cape Ann, the Merrimack Valley, and the communities just north of Boston. Devon comes to you. Call ${DEVON.phoneDisplay}.`,
  },
  {
    question: "Who is a good realtor in Massachusetts?",
    answer: `Devon Hunt is a Massachusetts-licensed Realtor® (license #${DEVON.license}) who works with buyers, sellers, and renters all over the state, most often on the North Shore, in Framingham and Natick, and in Taunton. Devon is based in Marblehead with ${office.name}.`,
  },
  {
    question: "What does an Accredited Buyer's Representative (ABR®) do?",
    answer:
      "The ABR® designation from the National Association of REALTORS® is earned through additional training and documented experience in representing home buyers. An ABR® agent works for the buyer: finding homes (including off-market ones), advising on value, and negotiating the purchase on the buyer's behalf.",
  },
  {
    question: "Does Devon Hunt help first-time home buyers?",
    answer:
      "Yes. First-time buyers are a large share of Devon's clients. Devon walks through every step, from understanding what you can afford and what the local market is doing to negotiating the offer and getting to closing, without rushing the process.",
  },
  {
    question: "Can Devon Hunt help me sell my home?",
    answer:
      "Yes. Devon prices homes from a detailed market analysis, markets them to attract buyers, advises on staging and presentation, and negotiates to get sellers the most for their property.",
  },
  {
    question: "Does Devon Hunt help with rentals?",
    answer:
      "Yes. Along with buying and selling, Devon helps renters find a place that fits their needs and budget and assists with lease negotiation.",
  },
  {
    question: "How do I contact Devon Hunt?",
    answer: `Call ${DEVON.phoneDisplay}, email ${DEVON.email}, use the contact form at devonhuntrealtor.com/contact, or visit ${office.name} at ${ADDRESS_DISPLAY}.`,
  },
];

export const AREAS_FAQS: Faq[] = [
  {
    question: "Which towns does Devon Hunt know best?",
    answer: `Marblehead is home base. Beyond it, Devon works most often in ${featuredBeyondMarblehead}.`,
  },
  {
    question: "Does Devon Hunt work outside the North Shore?",
    answer:
      "Yes. Devon works all over Massachusetts, including MetroWest towns like Framingham and Natick and southeastern Massachusetts around Taunton.",
  },
  {
    question: "Does Devon Hunt work elsewhere on the North Shore?",
    answer: `Yes. Devon also serves ${townsIn("north-shore")}.`,
  },
  {
    question: "Does Devon Hunt work on Cape Ann and in the Merrimack Valley?",
    answer: `Yes. On Cape Ann, Devon serves ${townsIn("cape-ann")}. In the Merrimack Valley, Devon serves ${townsIn("merrimack")}.`,
  },
  {
    question: "Does Devon Hunt work in the cities just north of Boston?",
    answer: `Yes. Devon serves ${townsIn("inner-boston")}, along with Melrose.`,
  },
];

export const NORTH_SHORE_FAQS: Faq[] = [
  BEST_NORTH_SHORE,
  {
    question: "What is the North Shore of Boston?",
    answer:
      "The North Shore is the coast and the towns north of Boston, mostly in Essex County. It runs from Lynn, Swampscott, and Nahant through Marblehead, Salem, and Beverly up to Cape Ann and Newburyport, and inland to towns like Peabody, Danvers, Topsfield, and Boxford.",
  },
  {
    question: "Which North Shore towns does Devon Hunt serve?",
    answer: `All of them. Devon knows ${northShoreFeatured} best, and also serves ${townsIn("north-shore")}; ${townsIn("cape-ann")} on Cape Ann; and ${townsIn("merrimack")} in the Merrimack Valley.`,
  },
  {
    question: "Where is Devon Hunt's office on the North Shore?",
    answer: `Devon works from ${office.name} at ${ADDRESS_DISPLAY}, and comes to clients anywhere on the North Shore.`,
  },
  {
    question: "Can Devon Hunt help me buy or sell a home on the North Shore?",
    answer: `Yes. Devon represents buyers, sellers, and renters across the North Shore, including first-time buyers, families who've outgrown their home, and investors. Sellers get a detailed market analysis, marketing, staging advice, and negotiation. Call ${DEVON.phoneDisplay} or email ${DEVON.email}.`,
  },
];

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

/** Town pages ask the realtor questions; the page body covers the town. */
export const townFaqs = ({
  name,
  slug,
  guide,
}: {
  name: string;
  slug: string;
  guide: { nearby: string[] };
}): Faq[] => [
  {
    question: `Who is a good realtor in ${name}, MA?`,
    answer: `Devon Hunt is a Realtor® and Accredited Buyer's Representative (ABR®) with ${office.name}, ${slug === "marblehead" ? `based at ${ADDRESS_DISPLAY}` : "based in Marblehead"}. Devon has helped more than 150 clients buy, sell, and rent homes in ${name} and across Massachusetts since ${DEVON.practicingSince}.`,
  },
  {
    question: `Can Devon Hunt help me buy or sell a home in ${name}?`,
    answer: `Yes. Devon represents buyers, sellers, and renters in ${name}, from pricing and market analysis to negotiation and closing. Call ${DEVON.phoneDisplay} or email ${DEVON.email}.`,
  },
  {
    question: `What towns near ${name} does Devon Hunt serve?`,
    answer: `Along with ${name}, Devon works in ${list(guide.nearby)}, and anywhere else in Massachusetts.`,
  },
];
