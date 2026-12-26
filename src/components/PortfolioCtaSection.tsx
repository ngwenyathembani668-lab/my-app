
import Link from "next/link";

export default function PortfolioCtaSection() {
  return (
    <section className="w-full py-20 px-6 bg-brand-black border-t border-brand-gold/15">
      <div className="max-w-5xl mx-auto p-10 sm:p-14 rounded-sm border border-brand-gold/35 bg-brand-gold/5 text-center">

        {/* Eyebrow Tag */}
        <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
          YOUR SESSION NEXT
        </span>

        {/* Main Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 leading-tight">
          Inspired by What You See?
        </h2>

        {/* Supporting Copy */}
        <p className="font-sans text-brand-white/80 text-base max-w-2xl mx-auto mt-4 leading-relaxed">
          Let’s discuss the lighting, location, and creative direction for
          your next portrait, personal branding shoot, or milestone event.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="font-sans bg-brand-gold text-brand-black font-semibold px-8 py-4 rounded-sm hover:bg-brand-gold/90 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Inquire About Availability
          </Link>

          <Link
            href="/services"
            className="font-sans border border-brand-gold/50 text-brand-white font-medium px-8 py-4 rounded-sm hover:border-brand-gold hover:text-brand-gold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Explore Session Packages
          </Link>
        </div>

        {/* Client Consent & Copyright Footnote */}
        <div className="mt-10 pt-6 border-t border-brand-gold/15 text-xs text-brand-white/60 max-w-xl mx-auto font-sans leading-relaxed">
          All client images are published with prior written consent.
          Prefer to keep your photoshoot private? Confidential gallery
          delivery is always respected.
        </div>

      </div>
    </section>
  );
}

