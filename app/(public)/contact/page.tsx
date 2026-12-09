import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import ContactClient from "./ContactClient";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact Devon Hunt",
  description:
    "Contact Devon Hunt, a Marblehead Realtor\u00AE with The Proper Nest Real Estate. Call 978-818-5303 or send a message about buying, selling, or renting on the North Shore.",
});

export default function ContactPage() {
  return <ContactClient />;
}
