import type { Metadata } from "next";
import { MembershipExperiencePage } from "@/components/experience/LuxuryPages";

export const metadata: Metadata = {
  title: "Membership",
  description: "Imperial Dishdasha private members club experience."
};

export default function MembershipPage() {
  return <MembershipExperiencePage />;
}
