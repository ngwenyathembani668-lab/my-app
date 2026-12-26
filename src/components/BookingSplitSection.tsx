
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type BookingFormData = {
  fullName: string;
  email: string;
  phone: string;
  sessionType: string;
  preferredDateLocation: string;
  sessionDetails: string;
  consent: boolean;
};

const initialFormData: BookingFormData = {
  fullName: "",
  email: "",
  phone: "",
  sessionType: "",
  preferredDateLocation: "",
  sessionDetails: "",
  consent: false,
};

const inputClassName =
  "w-full rounded-sm border border-brand-gold/30 bg-brand-black px-4 py-3 text-sm text-brand-white placeholder:text-brand-white/40 transition-colors focus:border-brand-gold focus:outline-none";

export default function BookingSplitSection() {
  const [formData, setFormData] =
    useState<BookingFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function updateField(
    field: keyof BookingFormData,
    value: string | boolean
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!formData.consent) {
      setErrorMessage(
        "Please provide consent before submitting your inquiry."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Your inquiry could not be submitted. Please try again.");
      }

      setIsSubmitted(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setFormData(initialFormData);
    setIsSubmitted(false);
    setErrorMessage("");
  }

  return (
    <section className="w-full bg-brand-black px-6 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-5">
        {/* Left Column: Direct Contact */}
        <div className="space-y-6 lg:col-span-2">
          <div className="space-y-6 rounded-sm border border-brand-gold/25 bg-brand-gold/5 p-8">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                GET IN TOUCH
              </p>

              <h2 className="font-serif text-2xl font-bold text-brand-white">
                Direct Contact
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-brand-white/75">
                Prefer to message directly? Reach out via WhatsApp or email to
                discuss session availability.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="border-b border-brand-gold/15 pb-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  Email
                </p>
                <a
                  href="mailto:bookings@153captures.co.za"
                  className="break-all text-brand-white transition-colors hover:text-brand-gold"
                >
                  tatendamujee7@gmail.com
                </a>
              </div>

              <div className="border-b border-brand-gold/15 pb-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  Phone / WhatsApp
                </p>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-white transition-colors hover:text-brand-gold"
                >
                  +27 81 730 8775
                </a>
              </div>

              <div className="border-b border-brand-gold/15 pb-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  Coverage Area
                </p>
                <p className="leading-relaxed text-brand-white/80">
                  Studio & On-Location Sessions (Gauteng & Travel by
                  Arrangement)
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  Instagram
                </p>
                <a
                  href="https://www.instagram.com/153_captures/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-white transition-colors hover:text-brand-gold"
                >
                  @153_captures
                </a>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-brand-gold px-6 py-3.5 font-semibold text-brand-gold transition-all hover:bg-brand-gold hover:text-brand-black"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.04 2C6.52 2 2.03 6.49 2.03 12.01c0 1.77.46 3.5 1.34 5.03L2 22l5.1-1.34a10 10 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.01S17.56 2 12.04 2Zm0 18.26h-.01a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.03.8.81-2.95-.2-.31a8.23 8.23 0 0 1-1.27-4.45c0-4.55 3.7-8.25 8.25-8.25 2.2 0 4.27.86 5.82 2.41a8.2 8.2 0 0 1 2.41 5.83c0 4.55-3.7 8.25-8.25 8.25Zm4.53-6.18c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.78.98-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.52.11-.11.25-.29.38-.43.13-.14.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29Z" />
              </svg>
              Message Us on WhatsApp
            </a>
          </div>

          <div className="border-l-2 border-brand-gold/50 pl-5">
            <h3 className="font-serif text-xl text-brand-white">
              Your Session, Your Vision
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-white/60">
              Every session begins with understanding what you want to
              capture. Share your ideas and we can discuss the details
              together.
            </p>
          </div>
        </div>

        {/* Right Column: Booking Form */}
        <div className="lg:col-span-3">
          <div className="rounded-sm border border-brand-gold/25 bg-brand-black p-8 sm:p-10">
            {isSubmitted ? (
              /* Submission Confirmation */
              <div className="flex min-h-96 flex-col items-center justify-center py-12 text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-brand-gold/50 bg-brand-gold/10">
                  <svg
                    className="h-8 w-8 text-brand-gold"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 12 4 4L19 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
                  INQUIRY RECEIVED
                </p>

                <h2 className="mt-4 font-serif text-3xl font-bold text-brand-white">
                  Thank You, {formData.fullName.split(" ")[0]}.
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-white/75">
                  Your booking inquiry has been received. We appreciate your
                  interest in 153_Captures and look forward to discussing your
                  photography session with you.
                </p>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 rounded-sm border border-brand-gold px-8 py-3 text-sm font-semibold text-brand-gold transition-colors hover:bg-brand-gold hover:text-brand-black"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-gold">
                    BOOKING INQUIRY
                  </p>

                  <h2 className="font-serif text-3xl font-bold text-brand-white">
                    Tell Us About Your Shoot
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-brand-white/65">
                    Complete the form below with a few details. We will use
                    your information to review your inquiry and discuss the
                    next steps.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-medium text-brand-white"
                    >
                      Full Name <span className="text-brand-gold">*</span>
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={(event) =>
                        updateField("fullName", event.target.value)
                      }
                      placeholder="Your full name"
                      className={inputClassName}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-brand-white"
                    >
                      Email Address <span className="text-brand-gold">*</span>
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      placeholder="you@example.com"
                      className={inputClassName}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-medium text-brand-white"
                    >
                      Phone / WhatsApp Number{" "}
                      <span className="text-brand-gold">*</span>
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      placeholder="+27 45 824 5612"
                      className={inputClassName}
                    />
                  </div>

                  {/* Session Type */}
                  <div>
                    <label
                      htmlFor="sessionType"
                      className="mb-2 block text-sm font-medium text-brand-white"
                    >
                      Session Type <span className="text-brand-gold">*</span>
                    </label>

                    <select
                      id="sessionType"
                      name="sessionType"
                      required
                      value={formData.sessionType}
                      onChange={(event) =>
                        updateField("sessionType", event.target.value)
                      }
                      className={`${inputClassName} appearance-none`}
                    >
                      <option value="" disabled>
                        Select a session type
                      </option>
                      <option value="Essential Portrait">
                        Essential Portrait
                      </option>
                      <option value="Signature Brand & Lifestyle">
                        Signature Brand & Lifestyle
                      </option>
                      <option value="Private Event Coverage">
                        Private Event Coverage
                      </option>
                      <option value="Custom Shoot">Custom Shoot</option>
                    </select>
                  </div>

                  {/* Preferred Date and Location */}
                  <div>
                    <label
                      htmlFor="preferredDateLocation"
                      className="mb-2 block text-sm font-medium text-brand-white"
                    >
                      Preferred Date & Location{" "}
                      <span className="text-brand-white/40">(Optional)</span>
                    </label>

                    <input
                      id="preferredDateLocation"
                      name="preferredDateLocation"
                      type="text"
                      value={formData.preferredDateLocation}
                      onChange={(event) =>
                        updateField(
                          "preferredDateLocation",
                          event.target.value
                        )
                      }
                      placeholder="e.g., Next month, Johannesburg / Studio"
                      className={inputClassName}
                    />
                  </div>

                  {/* Session Details */}
                  <div>
                    <label
                      htmlFor="sessionDetails"
                      className="mb-2 block text-sm font-medium text-brand-white"
                    >
                      Session Details & Vision{" "}
                      <span className="text-brand-gold">*</span>
                    </label>

                    <textarea
                      id="sessionDetails"
                      name="sessionDetails"
                      rows={4}
                      required
                      value={formData.sessionDetails}
                      onChange={(event) =>
                        updateField("sessionDetails", event.target.value)
                      }
                      placeholder="Tell us a bit about the look, outfit ideas, or occasion you are planning..."
                      className={`${inputClassName} resize-y`}
                    />
                  </div>

                  {/* POPIA / GDPR Consent */}
                  <div className="rounded-sm border border-brand-gold/15 bg-brand-gold/5 p-5">
                    <div className="flex items-start gap-3">
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        required
                        checked={formData.consent}
                        onChange={(event) =>
                          updateField("consent", event.target.checked)
                        }
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-brand-gold"
                      />

                      <label
                        htmlFor="consent"
                        className="text-sm leading-relaxed text-brand-white/75"
                      >
                        I consent to 153_Captures processing my contact details
                        to respond to my inquiry in accordance with the{" "}
                        <Link
                          href="/privacy-policy"
                          target="_blank"
                          className="text-brand-gold underline underline-offset-4 transition-colors hover:text-brand-white"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </label>
                    </div>
                  </div>

                  {/* Error Message */}
                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-sm border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full cursor-pointer rounded-sm bg-brand-gold py-4 font-semibold text-brand-black transition-all hover:bg-brand-gold/90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting
                      ? "Submitting Inquiry..."
                      : "Send Booking Inquiry"}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-brand-white/45">
                    Your details will be used to respond to your inquiry and
                    manage your booking request.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
