import Link from "next/link";

const bookingSteps = [
  {
    number: "01",
    title: "Share Your Vision",
    description:
      "Tell us your preferred shoot style, date, and location through our quick inquiry form.",
  },
  {
    number: "02",
    title: "Plan & Shoot",
    description:
      "We confirm session details, lighting direction, and outfits so you feel confident on camera.",
  },
  {
    number: "03",
    title: "Curated Gallery Delivery",
    description:
      "Receive your professionally color-graded, high-resolution images via a private online gallery.",
  },
];

export default function CtaTrustSection() {
  return (
    <section className="w-full border-t border-brand-gold/15 bg-brand-black py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* PART A — BOOKING PROCESS */}

        <div className="flex flex-col items-center text-center">

          {/* EYEBROW */}
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
            How It Works
          </span>

          {/* SECTION HEADING */}
          <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
            A Seamless Session From Start to Finish
          </h2>

          {/* THREE-STEP GRID */}
          <div className="mt-12 grid w-full grid-cols-1 gap-8 text-left md:grid-cols-3">

            {bookingSteps.map((step) => (
              <article
                key={step.number}
                className="flex flex-col border-t border-brand-gold/25 pt-6 transition-colors duration-300 hover:border-brand-gold"
              >
                {/* STEP NUMBER */}
                <span className="font-serif text-3xl font-bold text-brand-gold">
                  {step.number}
                </span>

                {/* STEP TITLE */}
                <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
                  {step.title}
                </h3>

                {/* STEP DESCRIPTION */}
                <p className="mt-3 font-sans text-sm leading-relaxed text-brand-white/75">
                  {step.description}
                </p>
              </article>
            ))}

          </div>
        </div>

        {/* PART B — FINAL BOOKING BANNER */}

        <div className="mx-auto mt-20 max-w-4xl rounded-sm border border-brand-gold/40 bg-brand-gold/5 p-10 text-center sm:p-14">

          {/* DECORATIVE EYEBROW */}
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
            153_Captures • Your Story, Your Vision
          </span>

          {/* FINAL CTA HEADING */}
          <h3 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to Create Something Timeless?
          </h3>

          {/* FINAL CTA DESCRIPTION */}
          <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-brand-white/80">
            Reach out to check date availability and discuss the right
            session package for your next portrait, brand shoot, or event.
          </p>

          {/* CONVERSION BUTTONS */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">

            {/* PRIMARY BOOKING CTA */}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-brand-gold px-8 py-4 font-sans text-sm font-semibold text-brand-black transition-all duration-300 hover:bg-brand-gold/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              Book Your Session
            </Link>

            {/* SECONDARY ABOUT CTA */}
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-sm border border-brand-gold/50 px-8 py-4 font-sans text-sm font-medium text-brand-white transition-all duration-300 hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              Meet the Photographer
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}
