
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] w-full items-center overflow-hidden bg-brand-black">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">

        {/* LEFT COLUMN — HERO CONTENT */}
        <div className="flex flex-col items-start gap-7">

          {/* BRAND EYEBROW */}
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
            153_CAPTURES • PORTRAIT & LIFESTYLE PHOTOGRAPHY
          </span>

          {/* MAIN HEADING */}
          <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Moments Worth Framing.
            <br />
            <span className="italic text-brand-gold">
              Captured
            </span>{" "}
            With Intention.
          </h1>

          {/* SUBHEADING */}
          <p className="max-w-xl font-sans text-base leading-relaxed text-brand-white/80 sm:text-lg">
            At 153_Captures, we create clean, expressive portraits and
            visual stories that reflect your individuality. Every session
            is thoughtfully tailored to your vision, with intentional
            lighting and careful attention to the details that make
            each image meaningful.
          </p>

          {/* CALL TO ACTION BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-2">

            {/* PRIMARY CTA */}
            <Link
              href="/contact"
              className="rounded-sm bg-brand-gold px-7 py-3.5 font-sans text-sm font-semibold text-brand-black transition-all duration-300 hover:bg-brand-gold/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              Book Your Session
            </Link>

            {/* SECONDARY CTA */}
            <Link
              href="/portfolio"
              className="rounded-sm border border-brand-gold/50 px-7 py-3.5 font-sans text-sm font-medium text-brand-white transition-all duration-300 hover:border-brand-gold hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
            >
              View Portfolio
            </Link>
          </div>

          {/* CRAFT & SERVICE HIGHLIGHTS */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-xs font-medium tracking-wide text-brand-white/70 sm:text-sm">
            <span>High-Resolution Digital Files</span>

            <span className="text-brand-gold" aria-hidden="true">
              •
            </span>

            <span>Professional Color Grading</span>

            <span className="text-brand-gold" aria-hidden="true">
              •
            </span>

            <span>Studio & On-Location</span>
          </div>
        </div>

        {/* RIGHT COLUMN — HERO CLIENT IMAGE */}
        <div className="relative mx-auto w-full max-w-md lg:ml-auto">

          {/* OFFSET GOLD FRAME */}
          <div
            className="absolute -right-3 -top-3 h-full w-full rounded-sm border border-brand-gold/40 sm:-right-4 sm:-top-4"
            aria-hidden="true"
          />

          {/* IMAGE CONTAINER */}
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-sm border border-brand-gold/20">

            <Image
              src="/images/153_Captures client portrait session.jpg"
              alt="153_Captures client portrait session"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-sm object-cover"
            />

            {/* SUBTLE IMAGE OVERLAY */}
            <div
              className="absolute inset-0 bg-linear-to-t from-brand-black/50 via-transparent to-transparent"
              aria-hidden="true"
            />

            {/* FLOATING CLIENT CAPTION */}
            <div className="absolute bottom-5 left-5 border border-brand-gold/30 bg-brand-black/90 px-4 py-2.5 backdrop-blur-md">
              <p className="font-sans text-xs font-medium tracking-wide text-brand-white">
                Client Session — 153_Captures
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
