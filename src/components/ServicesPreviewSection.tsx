
import Link from "next/link";

const services = [
  {
    id: "essential",
    title: "Essential Portrait",
    subtitle:
      "Ideal for individual portraits, graduations, and social profiles.",
    featured: false,
    features: [
      "1-hour studio or on-location session",
      "1 outfit change",
      "Curated set of high-resolution edited images",
      "Private online viewing gallery",
    ],
  },
  {
    id: "signature",
    title: "Signature Brand & Lifestyle",
    subtitle:
      "Designed for personal brands, creatives, and couple sessions.",
    featured: true,
    features: [
      "Up to 2-hour multi-look session",
      "Multiple outfit & backdrop options",
      "Expanded gallery of retouched high-res photos",
      "Pre-shoot creative direction & location planning",
    ],
  },
  {
    id: "event",
    title: "Private Event Coverage",
    subtitle:
      "Focused coverage for milestone celebrations, launches, and gatherings.",
    featured: false,
    features: [
      "Flexible hourly event coverage",
      "Candid & posed documentary storytelling",
      "Consistent color-graded digital gallery",
      "Print-ready & web-ready file exports",
    ],
  },
];

export default function ServicesPreviewSection() {
  return (
    <section className="w-full border-t border-brand-gold/15 bg-brand-black py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* SECTION HEADER */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">

          {/* EYEBROW */}
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
            Services & Sessions
          </span>

          {/* SECTION TITLE */}
          <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Tailored Photography Sessions
          </h2>

          {/* SECTION DESCRIPTION */}
          <p className="mx-auto mt-3 max-w-2xl font-sans text-base leading-relaxed text-brand-white/75">
            Whether you need individual portraits, personal branding, or
            private event coverage, each session is planned around your goals.
          </p>
        </div>

        {/* SERVICE PACKAGE GRID */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">

          {services.map((service) => (
            <article
              key={service.id}
              className={`relative flex flex-col justify-between rounded-sm border p-8 transition-all duration-300 hover:-translate-y-1 ${
                service.featured
                  ? "border-brand-gold bg-brand-gold/5"
                  : "border-brand-gold/20 bg-brand-black hover:border-brand-gold/60"
              }`}
            >
              {/* FEATURED BADGE */}
              {service.featured && (
                <div className="absolute -top-3 left-8">
                  <span className="inline-flex items-center bg-brand-gold px-4 py-1.5 font-sans text-xs font-bold tracking-widest text-brand-black">
                    MOST REQUESTED
                  </span>
                </div>
              )}

              <div>
                {/* PACKAGE TITLE */}
                <h3 className="font-serif text-2xl font-bold text-white">
                  {service.title}
                </h3>

                {/* PACKAGE SUBTITLE */}
                <p className="mt-2 font-sans text-sm leading-relaxed text-brand-white/70">
                  {service.subtitle}
                </p>

                {/* GOLD DIVIDER */}
                <div className="my-6 border-t border-brand-gold/20" />

                {/* PACKAGE FEATURES */}
                <ul className="flex flex-col gap-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 font-sans text-sm leading-relaxed text-brand-white/85"
                    >
                      {/* GOLD CHECKMARK */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m5 12 4 4L19 6"
                        />
                      </svg>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PACKAGE INQUIRY CTA */}
              <div className="mt-10">
                <Link
                  href={`/contact?service=${service.id}`}
                  className={`flex w-full items-center justify-center rounded-sm px-5 py-3.5 text-center font-sans text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold ${
                    service.featured
                      ? "bg-brand-gold text-brand-black hover:bg-brand-gold/90"
                      : "border border-brand-gold/50 text-brand-white hover:border-brand-gold hover:text-brand-gold"
                  }`}
                >
                  Inquire About This Session
                </Link>
              </div>
            </article>
          ))}

        </div>

        {/* FULL SERVICES PAGE LINK */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="font-sans text-sm font-medium text-brand-gold underline-offset-4 transition-all duration-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Compare Full Package Details & Add-Ons →
          </Link>
        </div>

      </div>
    </section>
  );
}
