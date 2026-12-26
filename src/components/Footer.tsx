
import Link from "next/link";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");

  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="w-full border-t border-brand-gold/20 bg-brand-black text-brand-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="font-serif text-3xl font-semibold tracking-wide text-brand-white"
          >
            153<span className="text-brand-gold">_Captures</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-brand-white/65">
            Portrait, personal branding, and event photography crafted with
            precision and timeless lighting.
          </p>

          <p className="mt-5 font-serif text-lg italic text-brand-gold">
            Your Story. Your Vision.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="mb-6 text-xs font-semibold tracking-widest text-brand-gold">
            EXPLORE
          </h3>

          <ul className="space-y-4 text-sm text-brand-white/70">
            <li><Link href="/" className="transition-colors hover:text-brand-gold">Home</Link></li>
            <li><Link href="/portfolio" className="transition-colors hover:text-brand-gold">Portfolio</Link></li>
            <li><Link href="/services" className="transition-colors hover:text-brand-gold">Services</Link></li>
            <li><Link href="/about" className="transition-colors hover:text-brand-gold">About</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-brand-gold">Contact</Link></li>
          </ul>
        </div>

        {/* Sessions */}
        <div>
          <h3 className="mb-6 text-xs font-semibold tracking-widest text-brand-gold">
            SESSIONS
          </h3>

          <ul className="space-y-4 text-sm text-brand-white/70">
            <li><Link href="/services" className="transition-colors hover:text-brand-gold">Studio Portraits</Link></li>
            <li><Link href="/services" className="transition-colors hover:text-brand-gold">Personal Branding</Link></li>
            <li><Link href="/services" className="transition-colors hover:text-brand-gold">Outdoor Lifestyle</Link></li>
            <li><Link href="/services" className="transition-colors hover:text-brand-gold">Private Events</Link></li>
          </ul>
        </div>

        {/* Connect & Legal */}
        <div>
          <h3 className="mb-6 text-xs font-semibold tracking-widest text-brand-gold">
            CONNECT & LEGAL
          </h3>

          <ul className="space-y-4 text-sm text-brand-white/70">
            <li>
              <Link href="/contact" className="transition-colors hover:text-brand-gold">
                Book a Session
              </Link>
            </li>
            <li>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-brand-gold"
                aria-label="Instagram"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" />
                </svg>
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-brand-gold"
                aria-label="WhatsApp"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.52 2 2.03 6.49 2.03 12.01c0 1.77.46 3.5 1.34 5.03L2 22l5.1-1.34a10 10 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.01S17.56 2 12.04 2Zm0 18.26h-.01a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.03.8.81-2.95-.2-.31a8.23 8.23 0 0 1-1.27-4.45c0-4.55 3.7-8.25 8.25-8.25 2.2 0 4.27.86 5.82 2.41a8.2 8.2 0 0 1 2.41 5.83c0 4.55-3.7 8.25-8.25 8.25Zm4.53-6.18c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.78.98-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.52.11-.11.25-.29.38-.43.13-.14.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.32-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29Z" />
                </svg>
                WhatsApp
              </a>
            </li>
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-brand-gold">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-gold/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-xs text-brand-white/50 sm:flex-row sm:text-left">
          <p>
            © {currentYear} 153_Captures. All rights reserved. All photographs
            are protected by copyright.
          </p>

          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-brand-gold"
          >
            Privacy & Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
