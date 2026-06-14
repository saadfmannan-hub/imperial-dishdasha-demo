import type { Metadata } from "next";
import { MembershipPreview } from "@/components/previews/MembershipPreview";

export const metadata: Metadata = {
  title: "Membership Portal Preview",
  description:
    "Hidden membership portal preview for Silver Elite, Gold Prestige, and Imperial Black client tiers.",
  robots: {
    index: false,
    follow: false
  }
};

export default function MembershipPreviewPage() {
  return <MembershipPreview />;
}
