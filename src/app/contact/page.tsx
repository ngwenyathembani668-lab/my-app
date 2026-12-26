import type { Metadata } from "next";
import ContactHeaderSection from "@/components/ContactHeaderSection";
import BookingSplitSection from "@/components/BookingSplitSection";
import BookingFaqSection from "@/components/BookingFaqSection";

export const metadata: Metadata = {
  title: "Contact & Book a Session | 153_Captures",
  description:
    "Inquire about portrait, personal branding, or event photography sessions with 153_Captures.",
};

export default function ContactPage() {
  return (
    <main>
        <ContactHeaderSection />
        <BookingSplitSection />
        <BookingFaqSection />
    </main>
  );
}
