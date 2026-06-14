import type { Metadata } from "next";
import { BespokeExperiencePage } from "@/components/experience/LuxuryPages";

export const metadata: Metadata = {
  title: "Bespoke",
  description: "A cinematic tailoring journey from consultation to delivery."
};

export default function BespokePage() {
  return <BespokeExperiencePage />;
}
