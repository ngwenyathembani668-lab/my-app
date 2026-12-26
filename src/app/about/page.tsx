import type { Metadata } from "next";
import AboutCtaSection from "@/components/AboutCtaSection";
import AboutHeaderSection from "@/components/AboutHeaderSection";
import PhotographerStorySection from "@/components/PhotographerStorySection";

export const metadata: Metadata = {
  title: "About | 153_Captures",
  description:
    "Learn about the creative philosophy, lighting craft, and client experience behind 153_Captures.",
};

export default function PortfolioPage() {
  return (
    <main>
        <AboutHeaderSection />
        <PhotographerStorySection />
        <AboutCtaSection />
    </main>
  );
}