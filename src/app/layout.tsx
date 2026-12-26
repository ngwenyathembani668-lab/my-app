import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  weight: ["600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "153_Captures | Luxury Photography",
    template: "%s | 153_Captures",
  },
  description:
    "153_Captures creates timeless, refined photography for people, places, and meaningful moments.",
  openGraph: {
    title: "153_Captures | Luxury Photography",
    description:
      "Timeless, refined photography for people, places, and meaningful moments.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} h-full`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-brand-black text-brand-white font-sans antialiased selection:bg-brand-gold selection:text-brand-black"
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
