import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Acknowledgements from "./_components/Acknowledgements";
import Benefits from "./_components/Benefits";
import HomeHero from "./_components/HomeHero";
import QuoteAndImage from "./_components/QuoteAndImage";
import Services from "./_components/Services";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description:
    "Devon Hunt is a Marblehead Realtor\u00AE and Accredited Buyer's Representative with The Proper Nest Real Estate, helping buyers, sellers, and renters across the North Shore of Boston since 2020.",
});

export default function Home() {
  return (
    <main id="main">
      <HomeHero />
      <Services />
      <QuoteAndImage />
      <Acknowledgements />
      <Benefits />
    </main>
  );
}
