import type { Metadata } from "next";
import PortfolioHeaderSection from "@/components/PortfolioHeaderSection";
import PortfolioGallerySection from "@/components/PortfolioGallerySection";
import PortfolioCtaSection from "@/components/PortfolioCtaSection";

export const metadata: Metadata = {
  title: "Portfolio | 153_Captures",
  description:
    "View selected portrait, personal branding, lifestyle, and event photography sessions by 153_Captures.",
};

export default function PortfolioPage() {
  return (
    <main>
        <PortfolioHeaderSection />
        <PortfolioGallerySection />
        <PortfolioCtaSection />
    </main>
  );
}