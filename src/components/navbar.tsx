"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  MessageSquareQuote,
} from "lucide-react";

const flooringLinks = [
  { label: "Flake", href: "/services/flake" },
  { label: "Metallic", href: "/services/metallic" },
  { label: "Quartz", href: "/services/quartz" },
  { label: "Solid", href: "/services/neat" },
  { label: "Concrete Coatings", href: "/services/concrete-coatings" },
  { label: "Cove Base", href: "/services/cove-base" },
  { label: "ESD", href: "/services/esd" },
  { label: "Grinding", href: "/services/grinding" },
  { label: "Moisture Mitigation", href: "/services/moisture-mitigation" },
  { label: "Removal", href: "/services/removal" },
  { label: "Sand Broadcast", href: "/services/sand" },
  { label: "Slurry Coat", href: "/services/slurry" },
  { label: "Urethane Cement", href: "/services/urethane-cement" },
  { label: "Wood Coatings", href: "/services/wood-coatings" },
];

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Flooring Systems",
    href: "/services",
    children: flooringLinks,
  },
  { label: "Floor Preparation", href: "/services/floor-preparation" },
  { label: "Portfolio", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleDropdownEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:h-20 lg:px-6">
        {/* Logo */}
        <Link href="/" className="shrink-0" aria-label="Epoxy Designs Home">
          <Image
            src="/images/logo-hero.png"
            alt="Epoxy Designs"
            width={180}
            height={48}
            className="h-9 w-auto lg:h-12"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/50 hover:text-primary"
                >
                  {link.label}
                  <ChevronDown
                    className={`size-3.5 transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div className="absolute left-0 top-full z-50 w-64 rounded-lg border border-border bg-white py-2 shadow-xl">
                    <div className="max-h-[70vh] overflow-y-auto">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/50 hover:text-primary"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+19782675448"
            className="flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-primary"
          >
            <Phone className="size-4" />
            (978) 267-5448
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-dark hover:shadow-lg"
          >
            <MessageSquareQuote className="size-4" />
            Get Quote
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted/50 lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="size-6" />
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] transform bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <span className="text-lg font-bold text-navy">Menu</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted/50"
            aria-label="Close menu"
          >
            <X className="size-6" />
          </button>
        </div>

        <nav className="flex flex-col overflow-y-auto p-4" style={{ maxHeight: "calc(100vh - 4rem)" }}>
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="border-b border-border/50 py-2">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-2 text-base font-semibold text-foreground"
                  onClick={() => setMobileDropdownOpen((prev) => !prev)}
                >
                  {link.label}
                  <ChevronDown
                    className={`size-4 transition-transform duration-200 ${
                      mobileDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileDropdownOpen && (
                  <div className="ml-3 flex flex-col border-l-2 border-primary/20 py-1">
                    <Link
                      href={link.href}
                      className="py-1.5 pl-3 text-sm font-semibold text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      All Flooring Systems
                    </Link>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="py-1.5 pl-3 text-sm text-muted transition-colors hover:text-primary"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="border-b border-border/50 py-3 text-base font-semibold text-foreground transition-colors hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}

          <div className="mt-6 flex flex-col gap-3">
            <a
              href="tel:+19782675448"
              className="flex items-center justify-center gap-2 rounded-lg border border-border py-3 text-sm font-semibold text-navy transition-colors hover:bg-muted/50"
            >
              <Phone className="size-4" />
              (978) 267-5448
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-dark"
              onClick={() => setMobileOpen(false)}
            >
              <MessageSquareQuote className="size-4" />
              Get Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
