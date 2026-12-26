
export default function ContactHeaderSection() {
  return (
    <section className="w-full border-b border-brand-gold/15 bg-brand-black px-6 pt-20 pb-12">
      <div className="mx-auto max-w-4xl text-center">
        {/* Eyebrow */}
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
          BOOK A SESSION
        </p>

        {/* Main Heading */}
        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-brand-white sm:text-5xl lg:text-6xl">
          Let’s Plan{" "}
          <span className="text-brand-gold italic">Your Shoot</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-white/80 sm:text-lg">
          Share a few details about the session you have in mind, and we will
          review your inquiry to discuss availability and suitable package
          options.
        </p>

        {/* Decorative Divider */}
        <div
          aria-hidden="true"
          className="mx-auto mt-8 h-0.5 w-16 bg-brand-gold/60"
        />
      </div>
    </section>
  );
}
