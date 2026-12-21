import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import GuidePage from "../_guides/GuidePage";
import { SELLING_GUIDE } from "../_guides/guides.constants";

export const metadata: Metadata = pageMetadata({
  path: SELLING_GUIDE.path,
  title: SELLING_GUIDE.title,
  description: SELLING_GUIDE.description,
});

export default function SellingGuidePage() {
  return <GuidePage guide={SELLING_GUIDE} />;
}
