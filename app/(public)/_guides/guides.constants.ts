/**
 * Buying and selling guides for Massachusetts. They answer the "how do I
 * buy/sell a house in Massachusetts" questions people ask search engines
 * and AI assistants, which is how those assistants come to cite Devon.
 *
 * Written 2026-12-21 from Massachusetts law and common practice, without
 * Devon's input. Devon should review them, like the town guides. Keep
 * dollar figures to ones set by law; anything else varies by deal.
 */
import { DEVON } from "@/lib/schema/devon";
import type { Faq } from "@/lib/schema/faq";
import { deedExcise } from "@/lib/utils/deed-excise.utils";
import { BUYING_GUIDE_LINK, SELLING_GUIDE_LINK } from "./guide-links";

export type Guide = {
  path: string;
  /** Page title before the site-wide suffix. */
  title: string;
  description: string;
  /** Breadcrumb and footer label. */
  label: string;
  heading: string;
  intro: string;
  /** Bump when the content changes; feeds the Article schema. */
  updated: string;
  steps: { title: string; body: string }[];
  rules: { title: string; items: { term: string; detail: string }[] };
  costs: { title: string; intro: string; items: string[] };
  faqs: Faq[];
};

const exampleExcise = deedExcise(700000).toLocaleString("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const contact = `Call ${DEVON.phoneDisplay} or email ${DEVON.email}.`;

export const BUYING_GUIDE: Guide = {
  ...BUYING_GUIDE_LINK,
  title: "How to Buy a Home in Massachusetts",
  description:
    "A step-by-step guide to buying a home in Massachusetts: pre-approval, buyer agreements, the Offer to Purchase, inspections, the P&S, and closing, from Marblehead Realtor® Devon Hunt.",
  heading: "Buying a home in Massachusetts",
  intro:
    "Buying here works a little differently than in most states: there are two contracts instead of one, attorneys handle the closing, and older homes come with lead paint rules. Here's how it goes, step by step.",
  updated: "2026-12-21",
  steps: [
    {
      title: "Get pre-approved",
      body: "Before you look seriously, talk to a lender and get a pre-approval letter. Sellers expect one with every offer, and it tells you what you can comfortably spend. First-time buyers should ask about MassHousing loans and the ONE Mortgage program, which can lower the down payment or the rate for buyers who qualify.",
    },
    {
      title: "Sign a buyer agreement with your agent",
      body: "Since August 2024, an agent working with you through the MLS needs a written agreement with you before you tour a home. It spells out what the agent does for you and how they're paid, and the terms are negotiable. Massachusetts also requires a short disclosure at your first meeting about a specific home that explains whom the agent represents.",
    },
    {
      title: "Make an offer",
      body: "The first contract in Massachusetts is the Offer to Purchase. It sets the price, a small initial deposit, your contingencies (inspection, financing, sometimes appraisal), and the deadlines. Once the seller signs it, it can be a binding contract on its own, so read it closely before you sign.",
    },
    {
      title: "Inspect the home",
      body: "Offers usually give the buyer a set number of days, often 7 to 10, to have the home inspected by a Massachusetts-licensed home inspector. Depending on the house you may also want a pest inspection, a radon test, or a lead inspection. If something turns up, you can negotiate a repair or a credit, or walk away within the contingency.",
    },
    {
      title: "Sign the Purchase and Sale Agreement",
      body: "The P&S is the full contract. The seller's attorney usually drafts it, your attorney reviews it, and it's typically signed a couple of weeks after the offer. At signing, buyers usually bring the total deposit up to about 5% of the price, held in escrow until closing.",
    },
    {
      title: "Get your mortgage commitment",
      body: "The P&S gives your lender a deadline to issue a mortgage commitment. The lender orders an appraisal and underwrites the loan. If the financing falls through before that deadline, the financing contingency protects your deposit.",
    },
    {
      title: "Close",
      body: "Massachusetts closings are run by attorneys. You'll do a final walk-through, sign the loan documents, and the deed is recorded at the county Registry of Deeds (for most of the North Shore, the Southern Essex Registry in Salem). Then you get the keys.",
    },
  ],
  rules: {
    title: "Massachusetts rules buyers should know",
    items: [
      {
        term: "Lead paint",
        detail:
          "For homes built before 1978, you'll get the Massachusetts Property Transfer Lead Paint Notification and have 10 days to arrange a lead inspection if you want one. If a child under six will live in the home, the Massachusetts Lead Law requires the owner to have it deleaded.",
      },
      {
        term: "Smoke and carbon monoxide certificate",
        detail:
          "The seller must get one from the local fire department before closing, so the detectors are checked before you move in.",
      },
      {
        term: "Septic systems",
        detail:
          "If the home has a septic system instead of town sewer, the seller generally must provide a Title 5 inspection showing whether it passes.",
      },
      {
        term: "Homestead protection",
        detail:
          "Your home is automatically protected from some creditors up to $125,000. Recording a Declaration of Homestead raises that to $500,000, and many buyers file one at closing.",
      },
      {
        term: "Owner's title insurance",
        detail:
          "Your lender requires a policy that protects the lender. A separate owner's policy that protects you is optional, paid once at closing.",
      },
    ],
  },
  costs: {
    title: "Buyer closing costs",
    intro:
      "Your lender will give you a Loan Estimate with the exact figures. Expect some combination of:",
    items: [
      "Lender fees and any points",
      "Appraisal and home inspection",
      "Your attorney's fee",
      "Lender's title insurance, plus an owner's policy if you want one",
      "Registry of Deeds recording fees",
      "Prepaid property taxes, homeowners insurance, and escrow deposits",
    ],
  },
  faqs: [
    {
      question: "How long does it take to buy a house in Massachusetts?",
      answer:
        "From an accepted offer, closing usually takes 30 to 60 days, mostly set by the mortgage timeline. Finding the right home first can take a few weeks or several months, depending on the town and the market.",
    },
    {
      question: "Do I need a lawyer to buy a house in Massachusetts?",
      answer:
        "Massachusetts closings are handled by attorneys, and the closing attorney usually represents the lender. Many buyers also hire their own attorney to review the Purchase and Sale Agreement and look out for their interests.",
    },
    {
      question: "Is an accepted offer binding in Massachusetts?",
      answer:
        "It can be. A signed Offer to Purchase can be an enforceable contract in Massachusetts even before the Purchase and Sale Agreement is signed, so know your contingencies and deadlines before you sign one.",
    },
    {
      question: "Who pays the buyer's agent in Massachusetts?",
      answer:
        "It's negotiated. Since the 2024 National Association of REALTORS® settlement, buyers sign a written agreement with their agent that states how the agent is paid. Sometimes the seller agrees to cover it as part of the deal, and sometimes the buyer pays.",
    },
    {
      question: "Can Devon Hunt help me buy a home in Massachusetts?",
      answer: `Yes. Devon Hunt is a Massachusetts Realtor® with The Proper Nest Real Estate in Marblehead and has helped more than 150 clients buy, sell, and rent homes since ${DEVON.practicingSince}, many of them first-time buyers. ${contact}`,
    },
  ],
};

export const SELLING_GUIDE: Guide = {
  ...SELLING_GUIDE_LINK,
  title: "How to Sell a Home in Massachusetts",
  description:
    "A step-by-step guide to selling a home in Massachusetts: pricing, the smoke certificate, Title 5, lead paint rules, offers, the P&S, and seller closing costs, from Marblehead Realtor® Devon Hunt.",
  heading: "Selling a home in Massachusetts",
  intro:
    "Most of a good sale happens before the house goes on the market: the right price, the paperwork Massachusetts requires, and a home that shows well. Here's how it goes, step by step.",
  updated: "2026-12-21",
  steps: [
    {
      title: "Price it from the market",
      body: "Start with a comparative market analysis: what similar homes nearby actually sold for, how long they took, and what's competing with you now. Priced right, a home draws buyers in the first weeks. Priced high, it sits, and the eventual price is often lower.",
    },
    {
      title: "Get the required paperwork started",
      body: "Book the smoke and carbon monoxide inspection with your fire department, and if you have a septic system, a Title 5 inspection. For a home built before 1978, have any lead paint records ready. Condo owners will need a 6(d) certificate from the association. Starting early keeps these from holding up the closing.",
    },
    {
      title: "Prepare and stage",
      body: "Small things pay off: fix what an inspector would flag, declutter, paint where it's tired, and light every room. Good photos come next, since that's where almost every buyer sees the home first.",
    },
    {
      title: "List and market",
      body: "The home goes on MLS PIN, the regional MLS for Massachusetts, which feeds Zillow, Realtor.com, and the other sites buyers use. Add good photos, a clear description, and showings and open houses on a schedule that works for you.",
    },
    {
      title: "Compare offers",
      body: "Look past the price: the size of the deposit, the type of financing, the contingencies, and the closing date all affect how likely the deal is to close. An Offer to Purchase you sign can be binding on its own, so choose carefully.",
    },
    {
      title: "Get through inspection and the P&S",
      body: "The buyer inspects, and may ask for repairs or a credit. Your attorney then drafts the Purchase and Sale Agreement, and the buyer usually adds to the deposit at signing. Next comes the buyer's appraisal and mortgage commitment.",
    },
    {
      title: "Close",
      body: "Your attorney prepares the deed and pays off your mortgage from the proceeds. The deed is signed, recorded at the Registry of Deeds, and the sale is final.",
    },
  ],
  rules: {
    title: "Massachusetts rules sellers should know",
    items: [
      {
        term: "Smoke and carbon monoxide certificate",
        detail:
          "Required before the home changes hands. The local fire department inspects the detectors and issues it, for a fee set by each town.",
      },
      {
        term: "Title 5 septic inspection",
        detail:
          "If the home has a septic system, the seller generally must have it inspected within two years before the sale (three if it has been pumped every year). A failed system must be fixed or replaced, which is often negotiated with the buyer.",
      },
      {
        term: "Lead paint notification",
        detail:
          "For homes built before 1978, sellers must give buyers the Massachusetts Property Transfer Lead Paint Notification and any lead records they have.",
      },
      {
        term: "Disclosure",
        detail:
          "Massachusetts doesn't require a general seller disclosure form, but you can't misrepresent the home's condition, and agents must tell buyers about known material defects.",
      },
      {
        term: "Deed excise tax",
        detail: `Paid by the seller at closing: $4.56 per $1,000 of the sale price in most of Massachusetts (Barnstable County has its own rate). On a $700,000 sale that's ${exampleExcise}.`,
      },
    ],
  },
  costs: {
    title: "Seller closing costs",
    intro: "Expect some combination of:",
    items: [
      "Real estate commission, which is negotiable",
      "Deed excise tax",
      "Your attorney's fee",
      "Smoke and carbon monoxide inspection fee",
      "Title 5 inspection, if the home has a septic system",
      "Mortgage payoff, prorated property taxes, and any condo fees owed",
    ],
  },
  faqs: [
    {
      question: "What do I need to sell a house in Massachusetts?",
      answer:
        "A smoke and carbon monoxide certificate from your fire department, a Title 5 inspection if the home has a septic system, the lead paint notification for homes built before 1978, and a 6(d) certificate for condos. Your attorney handles the deed and the closing.",
    },
    {
      question: "Who pays the deed excise tax in Massachusetts?",
      answer: `The seller. It's $4.56 per $1,000 of the sale price in most of Massachusetts, so ${exampleExcise} on a $700,000 sale. Barnstable County has its own rate.`,
    },
    {
      question: "How long does it take to sell a house in Massachusetts?",
      answer:
        "A well-priced home often goes under agreement within a few weeks of listing, and closing usually follows 30 to 60 days after the accepted offer, set mostly by the buyer's mortgage timeline.",
    },
    {
      question: "Do sellers have to disclose problems in Massachusetts?",
      answer:
        "Massachusetts doesn't require a general disclosure form, but sellers can't misrepresent the home, lead paint rules apply to homes built before 1978, and agents must disclose known material defects to buyers.",
    },
    {
      question: "Can Devon Hunt help me sell my home?",
      answer: `Yes. Devon Hunt is a Massachusetts Realtor® with The Proper Nest Real Estate in Marblehead. Devon prices homes from a detailed market analysis, markets them, advises on staging, and negotiates for sellers across the North Shore and Massachusetts. ${contact}`,
    },
  ],
};

export const GUIDES = [BUYING_GUIDE, SELLING_GUIDE];
