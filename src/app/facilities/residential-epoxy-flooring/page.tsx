import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Home,
  Car,
  Layers,
  Droplets,
  Dumbbell,
  WashingMachine,
  Plug,
  DoorOpen,
  Wrench,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Residential Epoxy Flooring | Garages, Basements & Home Gyms | Epoxy Designs, LLC",
  description:
    "Professional residential epoxy flooring for garages, basements, home gyms, laundry rooms, mudrooms & workshops. Durable, seamless coatings for New England homes. Free estimates!",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/residential-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Car,
    title: "Garages",
    description:
      "Chemical-resistant, easy-to-clean surfaces that stand up to hot tires, road salt, oil drips, and heavy foot traffic.",
    benefits: [
      "Resists hot tire pickup, road salt & oil",
      "Chemical-resistant surface for easy cleanup",
      "Slip-resistant textured finishes available",
      "Transforms the look of your entire garage",
    ],
    relatedServices: ["Flake Epoxy Systems", "Quartz Epoxy Systems"],
  },
  {
    icon: Layers,
    title: "Basements",
    description:
      "Moisture-resistant epoxy coatings that create a monolithic, non-porous membrane to resist water vapor and prevent mold and mildew growth.",
    benefits: [
      "Vapor barrier prevents moisture intrusion",
      "Mold and mildew resistant seamless surface",
      "Warmer underfoot than bare concrete",
      "Brightens dark below-grade spaces",
    ],
    relatedServices: ["Moisture Mitigation", "Metallic Epoxy"],
  },
  {
    icon: Dumbbell,
    title: "Home Gyms",
    description:
      "Impact-resistant floors that absorb dropped weights, resist scuffing from heavy equipment, and provide reliable traction during intense workouts.",
    benefits: [
      "Impact-resistant against dropped weights",
      "Easy to clean sweat and chalk dust",
      "Slip-resistant even when wet",
      "Professional studio-quality appearance",
    ],
    relatedServices: ["Flake Epoxy Systems", "Metallic Epoxy"],
  },
  {
    icon: WashingMachine,
    title: "Laundry Rooms",
    description:
      "Waterproof, seamless surfaces that prevent water from seeping into the concrete and pair with cove base for overflow containment.",
    benefits: [
      "Waterproof seamless surface",
      "Resists bleach, detergent & cleaning chemicals",
      "Pairs with cove base for overflow containment",
      "Brightens the space with reflective finishes",
    ],
    relatedServices: ["Neat Epoxy Coatings", "Cove Base Systems"],
  },
  {
    icon: Plug,
    title: "Utility Rooms",
    description:
      "Protect utility room slabs from water damage, seal concrete against dust and radon migration, and maximize visibility in low-light spaces.",
    benefits: [
      "Seals concrete against dust and radon migration",
      "Chemical resistant for rust and mineral deposits",
      "Maximizes visibility in low-light spaces",
      "Protects against water heater and pipe leaks",
    ],
    relatedServices: ["Neat Epoxy Coatings", "Moisture Mitigation"],
  },
  {
    icon: DoorOpen,
    title: "Mudrooms",
    description:
      "Handle road salt, snow, and mud without staining. Textured aggregate finishes provide slip resistance for wet boot traffic.",
    benefits: [
      "Handles road salt, snow & mud without staining",
      "Slip-resistant textured aggregate finishes",
      "Will not crack from freeze-thaw cycles",
      "Quick mop cleanup year-round",
    ],
    relatedServices: ["Quartz Epoxy Systems", "Flake Epoxy Systems"],
  },
  {
    icon: Wrench,
    title: "Workshops",
    description:
      "Impact and abrasion resistant surfaces that handle dropped tools, solvent spills, sawdust, and metal shavings with chemical resistance to oils.",
    benefits: [
      "Impact and abrasion resistant surface",
      "Chemical resistant to solvents and oils",
      "Seamless surface for easy sawdust cleanup",
      "Textured options for grip with heavy equipment",
    ],
    relatedServices: ["Flake Epoxy Systems", "Cove Base Systems"],
  },
];

const recommendedSystems = [
  {
    title: "Flake Epoxy",
    description: "Decorative multi-toned finishes with built-in slip resistance",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Quartz Epoxy",
    description: "Maximum texture and durability for high-traffic residential spaces",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Metallic Epoxy",
    description: "Stunning designer finishes with one-of-a-kind visual depth",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
  {
    title: "Neat Epoxy",
    description: "Clean, solid-color coatings ideal for utility and laundry rooms",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "Cove Base",
    description: "Seamless wall-to-floor transitions for waterproof containment",
    imageSrc: "/images/gallery/flake-2.jpg",
    href: "/services/cove-base",
  },
  {
    title: "Moisture Mitigation",
    description: "Vapor barrier systems for below-grade basement installations",
    imageSrc: "/images/gallery/neat-2.jpg",
    href: "/services/moisture-mitigation",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

const relatedFacilities = [
  {
    title: "Commercial",
    description: "Retail stores, offices, schools & restaurants",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    title: "Automotive",
    description: "Auto shops, service bays & detail centers",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/facilities/automotive-epoxy-flooring",
  },
  {
    title: "Institutional",
    description: "Gyms, fire stations & storage facilities",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/facilities/institutional-epoxy-flooring",
  },
];

export default function ResidentialEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Residential Epoxy Flooring"
        subtitle="Transform every room in your home with professional-grade epoxy floor coatings. From high-traffic garages to finished basements, our seamless resinous systems deliver lasting durability and a clean, polished look throughout your living spaces."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Residential" },
        ]}
        cta={[
          { label: "Get Free Quote", href: "/contact" },
          { label: "Call (978) 267-5448", href: "tel:+19782675448", variant: "outline" },
        ]}
      />

      {/* Applications Quick Nav */}
      <section className="border-b border-border bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {applications.map((app) => (
              <a
                key={app.title}
                href={`#${app.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-slate-50 px-4 py-2 text-sm font-medium text-navy transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                <app.icon className="size-4" />
                {app.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Why It Matters
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Professional Residential Epoxy Flooring for Every Room
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Your home&apos;s floors endure daily abuse from foot traffic, pets, spills, and seasonal conditions that New England weather adds on top. Bare concrete cracks, stains, and generates dust, while traditional flooring materials like carpet, vinyl, and tile trap moisture, harbor allergens, and deteriorate far sooner than homeowners expect.
              </p>
              <p>
                A professionally installed epoxy floor coating transforms any residential concrete surface into a seamless, high-performance finish that resists chemicals, moisture, impact, and abrasion for a decade or more. Unlike DIY kits that peel within months, our multi-coat systems bond permanently to properly prepared substrates and maintain their appearance through years of real-world use.
              </p>
              <p>
                Epoxy Designs LLC installs premium flake, metallic, quartz, and neat epoxy systems for every room in your home. Each project begins with professional diamond grinding and moisture testing to ensure the coating bonds correctly and lasts for years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Sections */}
      {applications.map((app, index) => (
        <section
          key={app.title}
          id={app.title.toLowerCase().replace(/\s+/g, "-")}
          className={index % 2 === 0 ? "bg-slate-50 py-16 lg:py-20" : "py-16 lg:py-20"}
        >
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <app.icon className="size-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                  {app.title === "Garages"
                    ? "Garage Epoxy Flooring"
                    : app.title === "Basements"
                    ? "Basement Epoxy Flooring"
                    : app.title === "Home Gyms"
                    ? "Home Gym Epoxy Flooring"
                    : app.title === "Laundry Rooms"
                    ? "Laundry Room Epoxy Flooring"
                    : app.title === "Utility Rooms"
                    ? "Utility Room Epoxy Flooring"
                    : app.title === "Mudrooms"
                    ? "Mudroom Epoxy Flooring"
                    : "Workshop Epoxy Flooring"}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {app.description}
              </p>

              {/* Benefits */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {app.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 size-5 shrink-0 text-accent" />
                    <span className="text-sm font-medium text-navy">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA for this section */}
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Get a Quote for Your {app.title === "Home Gyms" ? "Home Gym" : app.title === "Laundry Rooms" ? "Laundry Room" : app.title === "Utility Rooms" ? "Utility Room" : app.title}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Recommended Systems */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Solutions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Recommended Residential Flooring Systems
            </h2>
            <p className="mt-4 text-base text-muted">
              Each residential space has unique demands. These are the coating systems we most frequently install in New England homes.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedSystems.map((system) => (
              <ServiceCard
                key={system.href}
                title={system.title}
                description={system.description}
                imageSrc={system.imageSrc}
                href={system.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Where We Work
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Residential Epoxy Flooring Across New England
            </h2>
            <p className="mt-4 text-base text-muted">
              Epoxy Designs LLC provides professional residential epoxy flooring installation throughout the New England region. Select your state to learn more about our local services.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {serviceAreas.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="flex items-center justify-center gap-2 rounded-xl border border-border bg-white p-4 text-center font-heading font-bold text-navy transition-all hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,113,206,0.15)]"
              >
                <MapPin className="size-4 text-primary" />
                {area.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Facilities */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Related Facilities
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Explore More Facility Types
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {relatedFacilities.map((facility) => (
              <ServiceCard
                key={facility.href}
                title={facility.title}
                description={facility.description}
                imageSrc={facility.imageSrc}
                href={facility.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Upgrade Your Home Floors?"
        description="Contact us today for a free consultation and estimate on residential epoxy flooring for your home."
      />
    </main>
  );
}
