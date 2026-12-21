import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import GuidePage from "../_guides/GuidePage";
import { BUYING_GUIDE } from "../_guides/guides.constants";

export const metadata: Metadata = pageMetadata({
  path: BUYING_GUIDE.path,
  title: BUYING_GUIDE.title,
  description: BUYING_GUIDE.description,
});

export default function BuyingGuidePage() {
  return <GuidePage guide={BUYING_GUIDE} />;
}
