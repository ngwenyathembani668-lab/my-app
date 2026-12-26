
import Link from "next/link";

type Package = {
  id: number;
  title: string;
  tagline: string;
  quote: string;
  deliverables: string[];
  featured: boolean;
};

type AddOn = {
  id: number;
  title: string;
  description: string;
};

const packages: Package[] = [
  {
    id: 1,
    title: "Essential Portrait",
    tagline:
      "For individual portraits, graduations, and clean profile updates.",
    quote: "Custom quote upon inquiry",
    deliverables: [
      "1-hour studio or outdoor location shoot",
      "1 outfit look",
      "Curated set of professionally color-graded high-res images",
      "Web-ready & print-ready digital exports",
      "Private online viewing and download gallery",
    ],
    featured: false,
  },
  {
    id: 2,
    title: "Signature Brand & Lifestyle",
    tagline:
      "For entrepreneurs, creatives, couples, and visual brand refreshes.",
    quote: "Custom quote upon inquiry",
    deliverables: [
      "Up to 2-hour multi-look session",
      "Multiple outfit changes & backdrop/location variety",
      "Pre-shoot concept & pose direction call",
      "Expanded gallery of retouched high-res images",
      "Commercial-use personal branding license",
      "Private online gallery with easy sharing",
    ],
    featured: true,
  },
  {
    id: 3,
    title: "Private Event Coverage",
    tagline:
      "For milestone birthdays, intimate celebrations, and brand launches.",
    quote: "Custom quote upon inquiry",
    deliverables: [
      "Flexible multi-hour documentary coverage",
      "Candid guest moments & posed group portraits",
      "Consistent color-graded digital gallery",
      "High-resolution download access for host",
      "Optional confidential/private gallery setting",
    ],
    featured: false,
  },
];

const addOns: AddOn[] = [
  {
    id: 1,
    title: "Additional Edited Images",
    description:
      "Expand your final selection with extra retouched high-resolution photographs.",
  },
  {
    id: 2,
    title: "Extended Shoot Time",
    description:
      "Add extra shooting hours for additional locations, outfits, or larger group setups.",
  },
  {
    id: 3,
    title: "On-Location Travel",
    description:
      "Available for shoots across Gauteng and surrounding areas by prior arrangement.",
  },
  {
    id: 4,
    title: "Studio Space Arrangement",
    description:
      "Assistance coordinating an indoor studio setup tailored to your lighting style.",
  },
];

function GoldCheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5 shrink-0 text-brand-gold"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export default function PackagesGridSection() {
  return (
    <section className="w-full py-16 lg:py-24 px-6 bg-brand-black">
      {/* PART A: PHOTOGRAPHY PACKAGES */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {packages.map((pkg) => (
          <article
            key={pkg.id}
            className={`relative flex flex-col justify-between p-8 sm:p-10 rounded-sm border ${
              pkg.featured
                ? "border-brand-gold bg-brand-gold/5"
                : "border-brand-gold/20 bg-brand-black"
            }`}
          >
            {/* Featured Badge */}
            {pkg.featured && (
              <span className="absolute top-0 right-8 -translate-y-1/2 bg-brand-gold text-brand-black font-sans text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-sm">
                Most Requested
              </span>
            )}

            <div>
              {/* Package Heading */}
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {pkg.title}
              </h3>

              {/* Package Description */}
              <p className="font-sans text-sm text-brand-white/75 mt-2 leading-relaxed">
                {pkg.tagline}
              </p>

              {/* Quote Note */}
              <p className="font-sans text-xs uppercase tracking-wider text-brand-gold mt-4">
                {pkg.quote}
              </p>

              {/* Divider */}
              <div className="border-t border-brand-gold/20 my-6" />

              {/* Deliverables */}
              <ul className="space-y-4">
                {pkg.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-sans text-sm text-brand-white/80 leading-relaxed"
                  >
                    <GoldCheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Package CTA */}
            <div className="mt-10">
              <Link
                href="/contact"
                className={`font-sans w-full flex items-center justify-center text-center px-6 py-4 rounded-sm transition-all ${
                  pkg.featured
                    ? "bg-brand-gold text-brand-black font-semibold hover:bg-brand-gold/90"
                    : "border border-brand-gold/50 text-brand-white font-medium hover:border-brand-gold hover:text-brand-gold"
                } focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold`}
              >
                Request Quote &amp; Availability
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* PART B: OPTIONAL SESSION ADD-ONS */}
      <div className="max-w-7xl mx-auto mt-20 pt-16 border-t border-brand-gold/15">
        {/* Add-On Header */}
        <div>
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-gold">
            CUSTOMIZE YOUR SHOOT
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
            Optional Add-Ons
          </h2>
        </div>

        {/* Add-On Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {addOns.map((addon) => (
            <article
              key={addon.id}
              className="p-6 rounded-sm border border-brand-gold/20 bg-brand-gold/5"
            >
              <h3 className="font-serif text-xl font-bold text-white">
                {addon.title}
              </h3>

              <p className="font-sans text-sm text-brand-white/70 mt-3 leading-relaxed">
                {addon.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
