
import Link from "next/link";

export default function AboutCtaSection() {
  return (
    <section className="w-full py-20 px-6 bg-brand-black border-t border-brand-gold/15">
      <div className="max-w-5xl mx-auto p-10 sm:p-14 rounded-sm border border-brand-gold/35 bg-brand-gold/5 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold font-sans">
          WORK WITH 153_CAPTURES
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-white mt-3 leading-tight">
          Ready to Step in Front of the Lens?
        </h2>

        <p className="text-brand-white/80 text-base max-w-2xl mx-auto mt-4 leading-relaxed font-sans">
          Whether you are planning an individual portrait session, refreshing
          your personal brand, or hosting a private event, let’s create
          something worth keeping.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-brand-gold text-brand-black font-semibold font-sans px-8 py-4 rounded-sm hover:bg-brand-gold/90 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Book Your Session
          </Link>

          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center border border-brand-gold/50 text-brand-white font-medium font-sans px-8 py-4 rounded-sm hover:border-brand-gold hover:text-brand-gold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Explore the Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
