import type { Metadata } from "next";
import { StoryExperiencePage } from "@/components/experience/LuxuryPages";

export const metadata: Metadata = {
  title: "Story",
  description: "The Imperial Dishdasha house story: Omani heritage, craftsmanship, and private service philosophy."
};

export default function StoryPage() {
  return <StoryExperiencePage />;
}
