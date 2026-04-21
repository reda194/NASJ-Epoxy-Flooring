import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Warehouse,
  Factory,
  Truck,
  Cog,
  Dock,
  Plane,
  CheckCircle,
  ArrowRight,
  MapPin,
  ShieldCheck,
  ThermometerSun,
  Layers,
  Zap,
  ZapOff,
  Droplets,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Epoxy Flooring | Warehouses, Factories & Manufacturing Plants | Epoxy Designs, LLC",
  description:
    "Heavy-duty industrial epoxy flooring for warehouses, factories, manufacturing plants, distribution centers, loading docks & aircraft hangars. Serving New England. Free estimates!",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/industrial-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Warehouse,
    title: "Warehouses",
    id: "warehouses",
    description:
      "Warehouse floors endure constant forklift traffic, heavy pallet loads, and abrasive wear from daily logistics operations. Our industrial epoxy systems create a seamless, impact-resistant surface that withstands the relentless demands of high-volume storage environments. We apply high-build epoxy and urethane topcoats that resist tire marks, chemical spills, and surface gouging while maintaining a bright, light-reflective finish that improves visibility and safety throughout the facility.",
    benefits: [
      "Resists forklift tire marks and pallet jack wear",
      "Light-reflective finish improves warehouse visibility",
      "Seamless surface eliminates dirt-trapping joints",
      "Dust-proof coating protects stored inventory",
    ],
  },
  {
    icon: Cog,
    title: "Manufacturing Plants",
    id: "manufacturing-plants",
    description:
      "Manufacturing plant floors face a punishing combination of heavy machinery vibration, chemical exposure, thermal cycling, and constant foot and vehicle traffic. Our resinous flooring systems are formulated to resist oils, solvents, acids, and hydraulic fluids commonly found on production floors. We install urethane cement and high-performance epoxy systems that maintain structural integrity even under sustained mechanical stress and temperature fluctuations.",
    benefits: [
      "Resists oils, solvents, acids & hydraulic fluids",
      "Withstands heavy machinery vibration and thermal cycling",
      "Permanent bond through moisture mitigation prep",
      "Meets OSHA and regulatory safety standards",
    ],
  },
  {
    icon: Truck,
    title: "Distribution Centers",
    id: "distribution-centers",
    description:
      "Distribution centers require flooring that can keep pace with around-the-clock operations, automated sorting systems, and heavy rolling loads from pallet jacks and powered industrial trucks. Our seamless epoxy floor coatings eliminate joints and cracks where dirt accumulates and equipment wheels catch, creating a smooth, durable surface optimized for speed and efficiency.",
    benefits: [
      "Supports 24/7 operations and automated sorting",
      "Anti-slip lanes for pedestrian and forklift zones",
      "Color-coded zone markings for lean logistics",
      "OSHA-compliant traction at crossings",
    ],
  },
  {
    icon: Factory,
    title: "Factories",
    id: "factories",
    description:
      "Factory environments present some of the harshest conditions any floor will ever face, including extreme point loads from heavy equipment, chemical exposure from industrial processes, and thermal shock from steam cleaning or hot material handling. Our factory-grade epoxy and urethane cement systems deliver the chemical resistance, compressive strength, and seamless hygiene required for demanding production settings.",
    benefits: [
      "Extreme compressive strength for heavy equipment",
      "Thermal shock rated for steam cleaning",
      "Custom-engineered to your chemical exposure profile",
      "Monolithic surface meets sanitation standards",
    ],
  },
  {
    icon: Dock,
    title: "Loading Docks",
    id: "loading-docks",
    description:
      "Loading docks are transition zones that take a beating from heavy truck traffic, hydraulic dock levelers, dropped freight, and constant exposure to the elements. Water infiltration, road salt, freeze-thaw cycles, and petroleum drips create an aggressive environment that destroys unprotected concrete in a matter of years.",
    benefits: [
      "Resists freeze-thaw, road salt & petroleum drips",
      "Flexes with structural movement at dock levelers",
      "Anti-slip texture for wet, exposed dock areas",
      "Concrete repair included before coating",
    ],
  },
  {
    icon: Plane,
    title: "Aircraft Hangars",
    id: "aircraft-hangars",
    description:
      "Aircraft hangar floors must withstand extreme point loads from landing gear, exposure to aviation fuels, hydraulic fluids, de-icing chemicals, and the thermal stress of large door openings exposed to New England weather. Our high-performance hangar flooring systems use chemical-resistant epoxy and urethane topcoats that resist jet fuel, Skydrol hydraulic fluid, and other aggressive substances without softening or staining.",
    benefits: [
      "Resists jet fuel, Skydrol & de-icing chemicals",
      "Withstands landing gear point loads",
      "Bright finish for FOD detection",
      "Anti-slip zones in maintenance walkways",
    ],
  },
];

const recommendedSystems = [
  {
    title: "Urethane Cement",
    description: "The ultimate industrial flooring system -- extreme chemical resistance, thermal shock tolerance, and compressive strength for the harshest environments.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "Neat Epoxy",
    description: "Seamless, light-reflective epoxy coatings ideal for warehouses, distribution centers, and general industrial areas.",
    imageSrc: "/images/gallery/neat-2.jpg",
    href: "/services/neat",
  },
  {
    title: "Quartz Epoxy",
    description: "Quartz broadcast systems delivering superior slip resistance and abrasion protection for high-traffic industrial floors.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Floor Grinding",
    description: "Industrial diamond grinding that creates the surface profile necessary for a tenacious mechanical bond on large-scale slabs.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/grinding",
  },
  {
    title: "Moisture Mitigation",
    description: "Vapor barrier systems that prevent moisture-driven failures under high-performance industrial floor coatings.",
    imageSrc: "/images/gallery/flake-2.jpg",
    href: "/services/moisture-mitigation",
  },
  {
    title: "Slurry Coat",
    description: "Aggregate-reinforced slurry systems for heavy-traffic industrial areas requiring enhanced durability and texture.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/slurry",
  },
];

const relatedFacilities = [
  {
    title: "Commercial",
    description: "Retail stores, offices & commercial spaces",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    title: "Food & Beverage",
    description: "USDA & FDA compliant production facilities",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/facilities/food-beverage-epoxy-flooring",
  },
  {
    title: "Automotive",
    description: "Service bays, repair shops & detail centers",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/facilities/automotive-epoxy-flooring",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

export default function IndustrialEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Industrial Epoxy Flooring"
        subtitle="Heavy-duty epoxy and resinous flooring systems engineered for warehouses, manufacturing plants, factories, distribution centers, loading docks, and aircraft hangars. Built to withstand the most demanding industrial environments across New England."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Industrial" },
        ]}
        cta={[
          { label: "Get Free Quote", href: "/contact" },
          { label: "Call (978) 267-5448", href: "tel:+19782675448", variant: "outline" },
        ]}
      />

      {/* Quick Nav */}
      <section className="border-b border-border bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {applications.map((app) => (
              <a
                key={app.id}
                href={`#${app.id}`}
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
              Industrial-Grade Epoxy Flooring for Maximum Performance
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Industrial facilities require flooring systems that go far beyond standard coatings. From extreme point loads and chemical exposure to thermal cycling and constant heavy traffic, every industrial environment presents a unique set of challenges. Epoxy Designs installs high-performance resinous flooring systems — including epoxy, urethane cement, quartz broadcast, and slurry systems — that are specifically engineered to meet the rigorous demands of industrial operations throughout New England.
              </p>
              <p>
                Unprotected concrete in industrial settings deteriorates rapidly under the combined assault of forklift traffic, chemical spills, impact loads, and abrasive wear. Cracks and joint failures create tripping hazards, harbor contaminants, and lead to costly repairs that disrupt operations. Every square foot of damaged flooring reduces efficiency and increases liability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Sections */}
      {applications.map((app, index) => (
        <section
          key={app.id}
          id={app.id}
          className={index % 2 === 0 ? "bg-slate-50 py-16 lg:py-20" : "py-16 lg:py-20"}
        >
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <app.icon className="size-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                  Epoxy Flooring for {app.title}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {app.description}
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {app.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 size-5 shrink-0 text-accent" />
                    <span className="text-sm font-medium text-navy">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Get a Quote for Your {app.title.slice(0, -1)}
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
              Coating Systems
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Recommended Services for Industrial Facilities
            </h2>
            <p className="mt-4 text-base text-muted">
              Every industrial flooring project is unique. These are the coating systems and preparation services most commonly specified for warehouses, factories, and heavy industrial environments.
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
              Our Coverage
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Industrial Epoxy Flooring Across New England
            </h2>
            <p className="mt-4 text-base text-muted">
              Epoxy Designs provides industrial flooring installation throughout New England. We serve warehouses, factories, and manufacturing facilities in every state across the region.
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
        title="Ready to Upgrade Your Industrial Floor?"
        description="Contact us today for a free on-site consultation and estimate for your warehouse, factory, or industrial facility anywhere in New England."
      />
    </main>
  );
}
