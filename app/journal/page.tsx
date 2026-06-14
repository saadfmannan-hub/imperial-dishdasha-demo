import type { Metadata } from "next";
import { JournalExperiencePage } from "@/components/experience/LuxuryPages";

export const metadata: Metadata = {
  title: "House Journal",
  description: "A luxury publication from Imperial Dishdasha covering fabric, craftsmanship, heritage, and private fittings."
};

export default function JournalPage() {
  return <JournalExperiencePage />;
}
