import type { Metadata } from "next";
import { CrmPreview } from "@/components/previews/CrmPreview";

export const metadata: Metadata = {
  title: "CRM Preview",
  description:
    "Hidden CRM preview for Imperial Dishdasha client profiles, measurement records, order history, fabric preferences, and VIP status.",
  robots: {
    index: false,
    follow: false
  }
};

export default function CrmPreviewPage() {
  return <CrmPreview />;
}
