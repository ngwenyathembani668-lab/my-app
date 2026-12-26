import type { Metadata } from "next";
import PackagesGridSection from "@/components/PackagesGridSection";
import ServicesCtaSection from "@/components/ServicesCtaSection";
import ServicesHeaderSection from "@/components/ServicesHeaderSection";

export const metadata: Metadata = {
  title: "Services & Packages | 153_Captures",
  description:
    "Explore portrait, personal branding, and private event photography packages offered by 153_Captures.",
};

export default function ServicesPage() {
  return (
    <main>
        <ServicesHeaderSection />
        <PackagesGridSection />
        <ServicesCtaSection />
    </main>
  );
}