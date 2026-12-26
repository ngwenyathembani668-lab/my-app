import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | 153_Captures",
  description:
    "How 153_Captures collects, uses, and protects your personal information and photography rights.",
};

const sections = [
  {
    number: "01",
    title: "Overview & Commitment",
    content: (
      <p>
        153_Captures respects your privacy and is committed to protecting the
        personal information you share with us. We process personal information
        lawfully, fairly, and transparently, in accordance with South Africa&apos;s
        Protection of Personal Information Act (POPIA) and, where applicable,
        international data protection principles under the General Data
        Protection Regulation (GDPR).
      </p>
    ),
  },
  {
    number: "02",
    title: "Information We Collect",
    content: (
      <>
        <p>
          We collect only the information reasonably necessary to manage
          photography inquiries and provide our services. When you submit a
          booking or contact inquiry, this may include:
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-6">
          <li>Your name.</li>
          <li>Your email address.</li>
          <li>Your phone number or WhatsApp number.</li>
          <li>Your preferred photography session type.</li>
          <li>Your preferred session date and location.</li>
        </ul>
        <p className="mt-5">
          Our website may also generate basic technical server logs, such as
          request information and error records, where necessary to maintain
          website security, troubleshoot problems, and prevent misuse.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "How We Use Your Information",
    content: (
      <>
        <p>
          Personal information is used only for legitimate business purposes
          connected to your inquiry or photography session, including:
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-6">
          <li>Responding to photography and booking inquiries.</li>
          <li>Preparing and providing session quotations.</li>
          <li>Arranging and scheduling photoshoots.</li>
          <li>Providing access to private client photography galleries.</li>
          <li>Meeting applicable legal, tax, and accounting obligations.</li>
        </ul>
        <p className="mt-5">
          <strong className="font-semibold text-brand-white">
            153_Captures never sells or rents your personal data to third
            parties.
          </strong>{" "}
          We do not use inquiry information for unrelated purposes without an
          appropriate lawful basis or your consent where required.
        </p>
        <p className="mt-5">
          Information may be shared with service providers only where necessary
          to operate our website, communicate with clients, deliver galleries,
          or meet legal obligations. Such providers should process information
          only for the relevant service and subject to appropriate safeguards.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Self-Hosted Fonts & Zero Third-Party Font Tracking",
    content: (
      <p>
        The website&apos;s typefaces are self-hosted and served directly from our
        own domain. Your visit does not trigger font requests to external
        Google Fonts servers, and your IP address or browser information is not
        transmitted to Google Fonts for font delivery.
      </p>
    ),
  },
  {
    number: "05",
    title: "Cookies & Essential Storage",
    content: (
      <>
        <p>
          153_Captures aims to use only strictly necessary technical storage or
          cookies required for core website functionality, security, and
          reliable operation.
        </p>
        <p className="mt-5">
          Optional analytics or non-essential tracking technologies, if
          introduced, will only be activated with your consent where required
          by applicable law. You can manage or withdraw that consent through
          the controls provided on the website, where available.
        </p>
        <p className="mt-5">
          Your browser may also provide settings for blocking or deleting
          cookies. Disabling essential storage may affect some website
          functionality.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Photography Copyright & Client Image Consent",
    content: (
      <>
        <p>
          Unless otherwise agreed in writing, photographs created by
          153_Captures remain protected by applicable copyright law. All
          photographs displayed in our website portfolio and promotional
          materials are published only with prior client consent or an
          appropriate model release agreement.
        </p>
        <p className="mt-5">
          Agreeing to a photography session does not automatically mean that
          you agree to have your images used for public marketing or portfolio
          purposes. Portfolio use requires separate, appropriate permission.
        </p>
        <p className="mt-5">
          If you have previously consented to portfolio use and would like an
          image removed, you may request its removal at any time by contacting
          us. We will review and action reasonable removal requests, subject to
          any applicable legal obligations and practical limitations involving
          copies already distributed or shared by others.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Data Retention & Your Rights",
    content: (
      <>
        <p>
          We retain personal information only for as long as reasonably
          necessary to fulfil the purposes described in this policy, provide
          our services, resolve disputes, and meet applicable legal or
          accounting requirements. When information is no longer required, we
          take reasonable steps to securely delete it or remove identifying
          details.
        </p>
        <p className="mt-5">
          Depending on your location and the law that applies, you may have the
          right to:
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-6">
          <li>Request access to the personal information we hold about you.</li>
          <li>Ask us to correct inaccurate or incomplete information.</li>
          <li>Request deletion of personal information where legally permitted.</li>
          <li>Withdraw consent where processing is based on your consent.</li>
          <li>Object to or request restrictions on certain processing activities.</li>
          <li>
            Lodge a complaint with the relevant data protection authority.
          </li>
        </ul>
        <p className="mt-5">
          To submit a privacy request, contact us using the details below.
          Please provide enough information for us to identify your request.
          We may need to verify your identity before disclosing or changing
          personal information.
        </p>
        <div className="mt-6 rounded-sm border border-brand-gold/20 bg-brand-gold/5 p-6">
          <p className="font-semibold text-brand-white">
            Privacy requests & enquiries
          </p>
          <p className="mt-3">
            Email:{" "}
            <a
              href="mailto:info@153captures.co.za"
              className="text-brand-gold underline underline-offset-4 transition-colors hover:text-brand-white"
            >
              info@153captures.co.za
            </a>
          </p>
          <p className="mt-2">
            Contact form:{" "}
            <Link
              href="/contact"
              className="text-brand-gold underline underline-offset-4 transition-colors hover:text-brand-white"
            >
              Submit an enquiry
            </Link>
          </p>
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-brand-black px-6 py-20 text-brand-white">
      <div className="mx-auto max-w-4xl">
        {/* Page Header */}
        <header className="mb-16 text-center">
          <p className="mb-5 text-xs font-semibold tracking-widest text-brand-gold">
            LEGAL & COMPLIANCE
          </p>

          <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Privacy & Cookie Policy
          </h1>

          <p className="mt-6 text-sm tracking-wide text-brand-white/50">
            Last Updated: December 2026
          </p>

          <div className="mx-auto mt-8 h-px w-20 bg-brand-gold/60" />

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-brand-white/80">
            Your privacy matters. This policy explains how 153_Captures
            collects, uses, stores, and protects your personal information
            when you visit our website or enquire about our photography
            services.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="space-y-0">
          {sections.map((section) => (
            <section
              key={section.number}
              className="grid grid-cols-1 gap-5 border-t border-brand-gold/20 py-10 sm:grid-cols-[5rem_1fr] sm:gap-8"
            >
              <p className="font-serif text-2xl text-brand-gold/70">
                {section.number}
              </p>

              <div>
                <h2 className="mb-5 font-serif text-2xl font-medium sm:text-3xl">
                  {section.title}
                </h2>

                <div className="space-y-4 text-sm leading-relaxed text-brand-white/80 sm:text-base">
                  {section.content}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Important Disclaimer */}
        <aside className="mt-10 border border-brand-gold/30 bg-brand-gold/5 p-6 sm:p-8">
          <h2 className="font-serif text-xl font-medium text-brand-gold">
            Important Information
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-brand-white/75">
            This policy is a general privacy notice template prepared for
            153_Captures. It should be reviewed and updated as the business
            grows, introduces new services or technologies, or changes how it
            collects and processes personal information. It is not a substitute
            for legal advice. We recommend having the policy reviewed by a
            qualified privacy professional to confirm that it accurately
            reflects actual business practices and applicable POPIA and GDPR
            requirements.
          </p>
        </aside>

        {/* Contact Footer */}
        <div className="mt-16 border-t border-brand-gold/20 pt-10 text-center">
          <h2 className="font-serif text-2xl">
            Have a Privacy Question?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-white/70">
            If you have questions about this policy or how your information is
            handled, please get in touch.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center border border-brand-gold px-8 py-3 text-xs font-semibold tracking-widest text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-black"
          >
            CONTACT 153_CAPTURES
          </Link>
        </div>
      </div>
    </main>
  );
}
