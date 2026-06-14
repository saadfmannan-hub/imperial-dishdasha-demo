import type { Metadata } from "next";
import { PrivateConsultationExperiencePage } from "@/components/experience/LuxuryPages";

export const metadata: Metadata = {
  title: "Private Consultation",
  description: "Request access to the Imperial Dishdasha private fitting room."
};

export default function PrivateConsultationPage() {
  return <PrivateConsultationExperiencePage />;
}
