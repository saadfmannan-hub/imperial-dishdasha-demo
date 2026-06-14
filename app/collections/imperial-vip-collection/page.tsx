import type { Metadata } from "next";
import { CollectionDetailExperiencePage } from "@/components/experience/LuxuryPages";
import { collections } from "@/lib/data";

const collection = collections.find((item) => item.slug === "imperial-vip-collection")!;

export const metadata: Metadata = {
  title: collection.title,
  description: collection.narrative
};

export default function ImperialVipCollectionPage() {
  return <CollectionDetailExperiencePage slug="imperial-vip-collection" />;
}
