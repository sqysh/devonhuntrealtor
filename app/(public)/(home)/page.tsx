import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Acknowledgements from "./_components/Acknowledgements";
import Benefits from "./_components/Benefits";
import HomeHero from "./_components/HomeHero";
import QuoteAndImage from "./_components/QuoteAndImage";
import Services from "./_components/Services";
import FaqSection from "@/components/_shared/FaqSection";
import { HOME_FAQS } from "@/lib/schema/faq";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description:
    "Devon Hunt is a Marblehead Realtor\u00AE and Accredited Buyer's Representative with The Proper Nest Real Estate, helping buyers, sellers, and renters on the North Shore of Boston and across Massachusetts since 2020, including Framingham, Natick, and Taunton.",
});

export default function Home() {
  return (
    <main id="main">
      <HomeHero />
      <Services />
      <QuoteAndImage />
      <Acknowledgements />
      <Benefits />
      <FaqSection faqs={HOME_FAQS} className="mb-20 md:mb-28" />
    </main>
  );
}
