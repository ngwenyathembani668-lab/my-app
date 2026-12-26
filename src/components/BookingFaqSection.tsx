
const faqs = [
  {
    question: "How do I secure a session date?",
    answer:
      "Submit your preferred date and shoot type through the form above. Once we confirm availability and agree on your package details, we will share the booking confirmation steps.",
  },
  {
    question: "Do you shoot both in-studio and on-location?",
    answer:
      "Yes. Sessions can take place in a studio setting or at an outdoor/indoor location across Gauteng, with travel arrangements discussed during your inquiry.",
  },
  {
    question: "What details help you prepare a quote?",
    answer:
      "Sharing your session type, preferred date, location, approximate duration, and any reference ideas helps us recommend the most suitable package.",
  },
];

export default function BookingFaqSection() {
  return (
    <section className="w-full py-16 lg:py-20 px-6 bg-brand-black border-t border-brand-gold/15">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-gold font-sans">
            BEFORE YOU INQUIRE
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">
            Common Booking Questions
          </h2>
        </div>

        {/* FAQ Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {faqs.map((faq, index) => (
            <article
              key={faq.question}
              className="p-7 rounded-sm border border-brand-gold/20 bg-brand-gold/5 flex flex-col justify-between"
            >
              <div>
                <span className="block text-xs font-sans font-semibold tracking-widest text-brand-gold mb-4">
                  0{index + 1}
                </span>

                <h3 className="font-serif text-xl font-bold text-white">
                  {faq.question}
                </h3>

                <p className="font-sans text-sm text-brand-white/75 mt-3 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
