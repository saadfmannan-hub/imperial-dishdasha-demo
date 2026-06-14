import type { Metadata } from "next";
import { CollectionsExperiencePage } from "@/components/experience/LuxuryPages";

export const metadata: Metadata = {
  title: "Collections",
  description: "A luxury editorial catalogue of Imperial Dishdasha collections."
};

export default function CollectionsPage() {
  return <CollectionsExperiencePage />;
}
