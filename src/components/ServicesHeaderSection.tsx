
export default function ServicesHeaderSection() {
  return (
    <section className="w-full pt-20 pb-12 px-6 bg-brand-black border-b border-brand-gold/15">
      <div className="max-w-4xl mx-auto text-center">
        {/* Gold Eyebrow Tag */}
        <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
          SESSIONS &amp; PACKAGES
        </span>

        {/* Main Page Heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 leading-tight">
          Photography Tailored to{" "}
          <span className="text-brand-gold italic">
            Your Vision
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="font-sans text-brand-white/80 text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          Every session includes pre-shoot creative planning, intentional
          lighting, consistent color grading, and private online gallery
          delivery.
        </p>

        {/* Decorative Gold Divider */}
        <div
          aria-hidden="true"
          className="w-16 h-0.5 bg-brand-gold/60 mx-auto mt-8"
        />
      </div>
    </section>
  );
}
