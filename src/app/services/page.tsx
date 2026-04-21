import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Layers,
  Sparkles,
  Gem,
  Paintbrush,
  Mountain,
  ShieldCheck,
  FlaskConical,
  Zap,
  Droplets,
  TreePine,
  BrickWall,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Flooring Services New England | Epoxy Designs, LLC",
  description:
    "Explore our resinous flooring systems: metallic, flake, quartz, ESD, urethane cement & more. Serving New England. Request a free quote today!",
  alternates: {
    canonical: "https://epoxydesigns.net/services",
  },
};

const resinousServices = [
  {
    title: "Neat Epoxy",
    description:
      "A solid-color, high-performance coating system offering a clean, professional finish with excellent chemical and abrasion resistance.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "Flake Epoxy",
    description:
      "A decorative vinyl chip system that combines multi-color flake blends with durable epoxy for a textured, slip-resistant finish.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Quartz Epoxy",
    description:
      "A broadcast quartz aggregate system delivering a durable, slip-resistant surface with natural stone-like aesthetics.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Metallic Epoxy",
    description:
      "A premium reflective system using metallic pigments to create stunning, one-of-a-kind swirling patterns and depth effects.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
  {
    title: "Sand Broadcast",
    description:
      "A high-build, industrial-strength system with silica sand aggregate for maximum durability, traction, and performance.",
    imageSrc: "/images/gallery/sand-broadcast-1.jpg",
    href: "/services/sand",
  },
  {
    title: "Slurry Coat",
    description:
      "An aggregate-reinforced coating system delivering enhanced durability, thickness, and slip resistance for demanding environments.",
    imageSrc: "/images/gallery/slurry-produce.jpg",
    href: "/services/slurry",
  },
];

const specialtyServices = [
  {
    title: "Urethane Cement",
    description:
      "A heavy-duty cementitious urethane hybrid system engineered for extreme thermal, chemical, and physical demands.",
    imageSrc: "/images/gallery/urethane-cement.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "ESD Epoxy",
    description:
      "A specialized electrostatic dissipative system designed to safely control and discharge static electricity.",
    imageSrc: "/images/gallery/esd-industrial.jpg",
    href: "/services/esd",
  },
  {
    title: "Sealed Concrete",
    description:
      "Protective sealers that enhance and preserve the natural look of concrete while reducing dusting, staining, and moisture absorption.",
    imageSrc: "/images/gallery/sealed-concrete.jpg",
    href: "/services/concrete-coatings",
  },
  {
    title: "Wood Coatings",
    description:
      "Flexible resinous systems engineered for wood substrates, accommodating natural expansion and contraction.",
    imageSrc: "/images/gallery/wood-coatings.png",
    href: "/services/wood-coatings",
  },
  {
    title: "Epoxy Cove Base",
    description:
      "A seamless resinous transition from floor to wall — eliminating joints and creating a sanitary, professional finish.",
    imageSrc: "/images/gallery/cove-base-1.jpg",
    href: "/services/cove-base",
  },
];

const floorPrepServices = [
  {
    title: "Concrete Grinding",
    description:
      "Diamond grinding creates the ideal Concrete Surface Profile (CSP) for maximum epoxy adhesion and coating longevity.",
    href: "/services/grinding",
    icon: Layers,
  },
  {
    title: "Coating Removal",
    description:
      "Complete removal of existing coatings, paints, sealers, and adhesives to prepare a clean substrate for new systems.",
    href: "/services/removal",
    icon: Paintbrush,
  },
  {
    title: "Moisture Mitigation",
    description:
      "Vapor barrier and moisture mitigation systems that prevent hydrostatic pressure from compromising your epoxy floor.",
    href: "/services/moisture-mitigation",
    icon: Droplets,
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        title="Flooring Systems"
        subtitle="Premium resinous flooring systems engineered for durability, performance, and design across residential, commercial, and industrial environments."
        backgroundImage="/images/gallery/metallic-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        cta={[
          { label: "Get Free Quote", href: "/contact" },
          {
            label: "Call (978) 267-5448",
            href: "tel:+19782675448",
            variant: "outline",
          },
        ]}
      />

      {/* Overview Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Epoxy & Resinous Flooring
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              High-performance coating systems designed for residential,
              commercial, and industrial concrete floors.
            </p>
          </div>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              Epoxy Designs delivers high-performance resinous flooring systems
              engineered for luxury aesthetics and industrial durability. We
              specialize in commercial epoxy flooring, industrial coatings, and
              decorative resin systems designed to perform under demanding
              conditions while maintaining a refined, professional appearance.
              From high-gloss metallic epoxy floors to heavy-duty urethane
              cement systems, every installation is built with precision surface
              preparation, moisture control, and long-term structural performance
              in mind.
            </p>
            <p>
              Our portfolio includes metallic epoxy flooring, flake (chip)
              systems, neat epoxy coatings, slurry and sand-reinforced systems,
              quartz broadcast floors, urethane cement, ESD epoxy flooring,
              sealed concrete, and flexible resin systems for wood substrates.
              Each system is tailored to the specific environment — whether that
              means chemical resistance for manufacturing facilities, thermal
              shock protection for commercial kitchens, static control for
              laboratories, or elevated design finishes for showrooms and luxury
              residential spaces.
            </p>
            <p>
              In industrial and commercial environments, performance is
              non-negotiable. Our high-build epoxy and urethane flooring systems
              are engineered to withstand heavy traffic, impact, moisture vapor
              transmission, and hydrostatic pressure. We incorporate proper
              Concrete Surface Profile (CSP) preparation, moisture testing, and
              epoxy vapor mitigation systems when required to ensure superior
              adhesion and long-term reliability.
            </p>
            <p>
              For clients seeking both durability and design impact, our
              decorative resin systems deliver seamless, architectural-grade
              finishes without compromising strength. Metallic epoxy and custom
              flake systems create visually striking surfaces suitable for luxury
              garages, retail environments, and corporate spaces, while
              maintaining the chemical resistance and abrasion protection
              expected from commercial-grade flooring.
            </p>
            <p>
              Epoxy Designs provides expertly installed epoxy flooring and
              resinous coating systems throughout New England, serving
              residential, commercial, and industrial clients with uncompromising
              standards. Whether the project demands aesthetic sophistication,
              extreme durability, static control, or thermal resilience, our
              systems are engineered to perform — and built to last.
            </p>
          </div>
        </div>
      </section>

      {/* Standard Resinous Services Grid */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Standard Resinous
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Epoxy & Resinous Flooring
            </h2>
            <p className="mt-4 text-base text-muted">
              High-performance coating systems designed for residential,
              commercial, and industrial concrete floors.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resinousServices.map((service) => (
              <ServiceCard
                key={service.href}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                href={service.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">
              Specialty Resinous
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Specialty Flooring & Coatings
            </h2>
            <p className="mt-4 text-base text-muted">
              Specialized systems for unique environments — from extreme
              industrial conditions to decorative surfaces.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialtyServices.map((service) => (
              <ServiceCard
                key={service.href}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                href={service.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Floor Preparation Section */}
      <section className="bg-navy py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Floor Preparation
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
              Floor Preparation Services
            </h2>
            <p className="mt-4 text-base text-slate-300">
              The most critical step in any epoxy flooring project. Proper
              surface preparation is the difference between a floor that lasts
              15+ years and one that fails in months.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {floorPrepServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-white/10"
              >
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/20 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <service.icon className="size-6" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
                  Learn More
                  <ArrowRight className="size-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Not Sure Which System Is Right?"
        description="Contact us for a free consultation. We'll assess your space and recommend the ideal flooring solution for your needs and budget."
      />
    </main>
  );
}
