import type { Metadata } from "next";
import { ExecutiveDashboard } from "@/components/previews/ExecutiveDashboard";

export const metadata: Metadata = {
  title: "Executive Dashboard Preview",
  description:
    "Hidden owner dashboard preview for Imperial Dishdasha revenue analytics, customer analytics, membership analytics, production analytics, and AI insights.",
  robots: {
    index: false,
    follow: false
  }
};

export default function ExecutiveDashboardPreviewPage() {
  return <ExecutiveDashboard />;
}
