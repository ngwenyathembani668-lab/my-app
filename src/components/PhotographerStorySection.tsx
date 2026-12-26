
import Image from "next/image";

const craftPillars = [
  {
    number: "01",
    title: "Guided Direction",
    description:
      "Clear, step-by-step posing and expression coaching throughout your session so you never feel awkward or unsure.",
  },
  {
    number: "02",
    title: "Controlled Lighting",
    description:
      "Thoughtful use of studio strobes and natural light to bring depth, clarity, and polish to every frame.",
  },
  {
    number: "03",
    title: "Refined Retouching",
    description:
      "Balanced, true-to-life color grading and clean retouching that preserves natural texture without over-editing.",
  },
];

export default function PhotographerStorySection() {
  return (
    <section className="w-full py-16 lg:py-24 px-6 bg-brand-black">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Editorial Image Frame */}
        <div className="lg:col-span-5">
          <div className="relative aspect-4/5 w-full max-w-md mx-auto rounded-sm overflow-hidden border border-brand-gold/35">
            <Image
              src="/images/portfolio-3.jpg"
              alt="153_Captures creative direction and portrait craft"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />

            <div className="absolute bottom-0 left-0 w-full bg-brand-black/90 border-t border-brand-gold/25 px-5 py-3">
              <p className="text-xs uppercase tracking-widest text-brand-gold font-sans">
                153_Captures • Gauteng, South Africa
              </p>
            </div>
          </div>
        </div>

        {/* Brand Story & Craft Philosophy */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold font-sans">
            THE APPROACH
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-white leading-tight">
            Capturing Confidence, Not Just Poses
          </h2>

          <div className="space-y-5">
            <p className="text-brand-white/80 text-base leading-relaxed font-sans">
              Stepping in front of a camera can feel intimidating, especially
              when it is your first professional photoshoot. At 153_Captures,
              every session begins with clear communication, a relaxed pace,
              and practical pose guidance. The aim is to help you feel
              comfortable, understand what to expect, and express yourself
              naturally throughout the experience.
            </p>

            <p className="text-brand-white/80 text-base leading-relaxed font-sans">
              Careful attention to lighting, clean composition, and natural
              skin-tone color grading shapes the final result. Each image is
              approached with clarity and consistency, creating photographs
              that feel refined across social media, personal brand websites,
              and physical prints.
            </p>
          </div>
        </div>
      </div>

      {/* Core Craft Pillars */}
      <div className="max-w-6xl mx-auto mt-20 pt-16 border-t border-brand-gold/15 grid grid-cols-1 md:grid-cols-3 gap-8">
        {craftPillars.map((pillar) => (
          <article
            key={pillar.number}
            className="p-7 rounded-sm border border-brand-gold/20 bg-brand-gold/5"
          >
            <p className="text-sm font-semibold tracking-widest text-brand-gold font-sans mb-5">
              {pillar.number}
            </p>

            <h3 className="font-serif text-2xl font-bold text-brand-white mb-3">
              {pillar.title}
            </h3>

            <p className="text-brand-white/80 text-sm leading-relaxed font-sans">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
