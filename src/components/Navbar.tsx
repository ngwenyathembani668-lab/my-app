// export default function Navbar() {
//   return null;
// }


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle sticky navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu with Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const linkClasses = (href: string) =>
    `font-sans text-sm font-medium tracking-wide transition-colors duration-300 ${
      isActive(href)
        ? "text-brand-gold"
        : "text-brand-white/80 hover:text-brand-gold"
    }`;

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-brand-black/95 backdrop-blur-lg border-b border-brand-gold/20"
          : "bg-brand-black/95 backdrop-blur-md"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10"
        aria-label="Main navigation"
      >
        {/* BRAND LOGO */}
        <Link
          href="/"
          className="shrink-0 font-serif text-2xl font-bold tracking-wider text-brand-white transition-opacity hover:opacity-80"
          aria-label="153 Captures - Home"
          onClick={closeMobileMenu}
        >
          153<span className="text-brand-gold">_Captures</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClasses(link.href)}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <Link
          href="/contact"
          className="hidden rounded-sm bg-brand-gold px-5 py-2.5 font-sans text-sm font-semibold text-brand-black transition-all duration-300 hover:bg-brand-gold/90 md:inline-flex"
        >
          Book a Shoot
        </Link>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-brand-white transition-colors hover:text-brand-gold md:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? (
            // CLOSE ICON
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // HAMBURGER ICON
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* MOBILE NAVIGATION DRAWER */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-b border-brand-gold/20 bg-brand-black transition-all duration-300 ease-in-out md:hidden ${
          mobileMenuOpen
            ? "max-h-125 opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
      >
        <div className="flex flex-col gap-6 px-6 py-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={linkClasses(link.href)}
              aria-current={isActive(link.href) ? "page" : undefined}
              tabIndex={mobileMenuOpen ? 0 : -1}
            >
              {link.name}
            </Link>
          ))}

          {/* MOBILE CTA */}
          <Link
            href="/contact"
            onClick={closeMobileMenu}
            tabIndex={mobileMenuOpen ? 0 : -1}
            className="mt-2 flex w-full items-center justify-center rounded-sm bg-brand-gold px-5 py-3 font-sans text-sm font-semibold text-brand-black transition-all duration-300 hover:bg-brand-gold/90"
          >
            Book a Shoot
          </Link>
        </div>
      </div>
    </header>
  );
}
