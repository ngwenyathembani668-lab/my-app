
import Link from "next/link";

export default function ServicesCtaSection() {
  return (
    <section className="w-full py-20 px-6 bg-brand-black border-t border-brand-gold/15">
      <div className="max-w-5xl mx-auto p-10 sm:p-14 rounded-sm border border-brand-gold/35 bg-brand-gold/5 text-center">

        {/* Gold Eyebrow Tag */}
        <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
          CUSTOM SESSIONS
        </span>

        {/* Main Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 leading-tight">
          Need a Custom Photography Package?
        </h2>

        {/* Supporting Description */}
        <p className="font-sans text-brand-white/80 text-base max-w-2xl mx-auto mt-4 leading-relaxed">
          Have a specific creative concept, multi-location shoot, or
          graduation group session in mind? Share your requirements
          and we will put together a tailored quote.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="font-sans bg-brand-gold text-brand-black font-semibold px-8 py-4 rounded-sm hover:bg-brand-gold/90 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Request a Custom Quote
          </Link>

          <Link
            href="/portfolio"
            className="font-sans border border-brand-gold/50 text-brand-white font-medium px-8 py-4 rounded-sm hover:border-brand-gold hover:text-brand-gold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            View Client Work
          </Link>
        </div>

        {/* Transparent Booking Note */}
        <div className="font-sans mt-10 pt-6 border-t border-brand-gold/15 text-xs text-brand-white/60 max-w-xl mx-auto leading-relaxed">
          All session scopes, image counts, and usage terms are
          confirmed clearly in writing prior to booking so there
          are never any surprises.
        </div>

      </div>
    </section>
  );
}
