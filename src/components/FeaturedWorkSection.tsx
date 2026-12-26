
import Image from "next/image";
import Link from "next/link";

const portfolioItems = [
  {
    src: "/images/portfolio-1.jpg",
    title: "Studio Portrait Session",
    category: "Portraits",
  },
  {
    src: "/images/portfolio-2.jpg",
    title: "Outdoor Lifestyle Shoot",
    category: "Lifestyle",
  },
  {
    src: "/images/portfolio-3.jpg",
    title: "Editorial Branding",
    category: "Personal Brand",
  },
  {
    src: "/images/portfolio-4.jpg",
    title: "Milestone Celebration",
    category: "Events",
  },
];

export default function FeaturedWorkSection() {
  return (
    <section className="w-full border-t border-brand-gold/15 bg-brand-black py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center">

          {/* EYEBROW */}
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
            Selected Work
          </span>

          {/* SECTION TITLE */}
          <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Recent Client Sessions
          </h2>

          {/* SECTION DESCRIPTION */}
          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-brand-white/75">
            A curated look at recent portraits and on-location sessions
            captured by 153_Captures.
          </p>
        </div>

        {/* FOUR-PHOTO EDITORIAL GRID */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioItems.map((item) => (
            <article
              key={item.src}
              className="group relative aspect-4/5 overflow-hidden rounded-sm border border-brand-gold/25 bg-brand-black"
            >
              {/* PORTFOLIO IMAGE */}
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* BOTTOM GRADIENT OVERLAY */}
              <div
                className="absolute inset-0 bg-linear-to-t from-brand-black/90 via-brand-black/20 to-transparent"
                aria-hidden="true"
              />

              {/* IMAGE INFORMATION */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5">

                {/* CATEGORY */}
                <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  {item.category}
                </span>

                {/* TITLE */}
                <h3 className="mt-2 font-serif text-xl font-semibold text-white sm:text-2xl">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM PORTFOLIO CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-sm border border-brand-gold px-8 py-3.5 font-sans text-sm font-semibold uppercase tracking-wider text-brand-gold transition-all duration-300 hover:bg-brand-gold hover:text-brand-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
          >
            Explore Full Portfolio

            {/* ARROW ICON */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 12h14m-7-7 7 7-7 7"
              />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
