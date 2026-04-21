import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Flame,
  Shield,
  Dumbbell,
  Droplets,
  Settings,
  Warehouse,
  Server,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Institutional Epoxy Flooring | Fire Stations, Gyms & Data Centers | Epoxy Designs, LLC",
  description:
    "Institutional epoxy flooring for fire stations, police stations, gyms, locker rooms, mechanical rooms, storage facilities & data centers. Durable, chemical-resistant coatings across New England.",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/institutional-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Flame,
    title: "Fire Stations",
    id: "fire-stations",
    description:
      "Fire station apparatus bays endure extreme abuse from heavy trucks, hydraulic fluid drips, diesel fuel spills, and the constant scraping of turnout gear and equipment across the floor. A high-build epoxy or urethane cement system provides the chemical resistance and compressive strength needed to withstand these daily demands. Beyond the apparatus bay, living quarters, kitchens, and workout areas all benefit from seamless, easy-to-sanitize epoxy surfaces.",
    benefits: [
      "Resists diesel, hydraulic fluid & tire marks",
      "Chemical resistant for decon areas",
      "Slip-resistant even when wet",
      "Withstands heavy apparatus weight",
    ],
  },
  {
    icon: Shield,
    title: "Police Stations",
    id: "police-stations",
    description:
      "Police stations require flooring that performs reliably under constant foot traffic from officers, detainees, and administrative staff while resisting the chemical exposure that comes with evidence processing areas, sally ports, and vehicle maintenance bays. Sally ports and booking areas face unique challenges including tire marks, deicing salt, bodily fluids, and harsh cleaning chemicals.",
    benefits: [
      "Durable for heavy foot traffic areas",
      "Chemical resistant for booking and evidence areas",
      "Easy to maintain and sanitize",
      "Professional appearance for public areas",
    ],
  },
  {
    icon: Dumbbell,
    title: "Gyms & Fitness Centers",
    id: "gyms-fitness-centers",
    description:
      "Gymnasiums and fitness centers subject floors to dropped weights, dragged equipment, heavy foot traffic, and constant exposure to sweat and cleaning chemicals. Epoxy flooring systems deliver the impact resistance and surface hardness required to handle this abuse while maintaining an attractive, professional finish. Custom color options allow facility owners to incorporate branding, lane markings, or zone designations directly into the floor.",
    benefits: [
      "Impact resistant against dropped weights",
      "Slip-resistant even when wet with sweat",
      "Easy to clean and sanitize daily",
      "Handles heavy equipment rolling loads",
    ],
  },
  {
    icon: Droplets,
    title: "Locker Rooms",
    id: "locker-rooms",
    description:
      "Locker rooms present one of the most demanding environments for any flooring system due to constant moisture, standing water, soap residue, and the need for strict sanitation to prevent bacterial and fungal growth. Seamless epoxy coatings eliminate the grout lines and seams found in tile installations, removing the primary harbor points for mold, mildew, and harmful pathogens like MRSA. Integral cove base detailing carries the coating up the wall edge to create a fully sealed, watertight perimeter.",
    benefits: [
      "Waterproof seamless surface",
      "Mold and mildew resistant",
      "Slip-resistant in wet conditions",
      "Withstands shower chemicals and foot traffic",
    ],
  },
  {
    icon: Settings,
    title: "Mechanical Rooms",
    id: "mechanical-rooms",
    description:
      "Mechanical rooms house boilers, HVAC systems, pumps, and electrical panels that can produce oil drips, coolant leaks, and condensation on the floor surface. A chemical-resistant epoxy coating protects the concrete slab from these ongoing exposures while creating a light-colored, easy-to-clean surface that makes it simple to spot leaks and spills before they become larger problems. A properly coated mechanical room floor also improves lighting conditions by reflecting overhead illumination.",
    benefits: [
      "Chemical resistant to oils and lubricants",
      "Seals concrete against moisture migration",
      "Easy to clean for maintenance access",
      "Maximizes visibility in utility spaces",
    ],
  },
  {
    icon: Warehouse,
    title: "Storage Facilities",
    id: "storage-facilities",
    description:
      "Storage facilities and warehouses require flooring that can handle the rolling loads of forklifts, pallet jacks, and heavy shelving systems without cracking or wearing through. A high-build epoxy floor coating distributes point loads across the slab while providing a dust-free, sealed surface that keeps stored goods clean and prevents concrete dusting from contaminating sensitive inventory. Self-storage operators benefit from epoxy coatings that brighten interior corridors, reduce dust and debris, and create a premium appearance.",
    benefits: [
      "Impact and abrasion resistant surface",
      "Resists forklift traffic and pallet wear",
      "Dust-proof sealed concrete surface",
      "Low maintenance long-term solution",
    ],
  },
  {
    icon: Server,
    title: "Data Centers",
    id: "data-centers",
    description:
      "Data centers demand flooring that controls electrostatic discharge to protect servers, networking equipment, and stored data worth millions of dollars. Our ESD (electrostatic dissipative) epoxy systems incorporate conductive materials and copper grounding grids that safely channel static electricity to approved ground points, maintaining resistance within the strict ranges required by industry standards. Beyond static control, data center floors must resist the rolling loads of server racks and maintain a clean, dust-free environment.",
    benefits: [
      "ESD-safe static-dissipative coating",
      "Dust-free sealed surface protects equipment",
      "Chemical resistant for cooling system leaks",
      "Meets ANSI/ESD standards for electronics",
    ],
  },
];

const recommendedSystems = [
  {
    title: "Flake Epoxy",
    description: "Decorative, slip-resistant finishes ideal for gyms and common areas",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Quartz Epoxy",
    description: "Heavy-duty textured coatings for high-traffic institutional spaces",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Neat Epoxy",
    description: "Clean, solid-color coatings for mechanical rooms and storage areas",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "ESD Flooring",
    description: "Static-dissipative systems for data centers and sensitive equipment",
    imageSrc: "/images/gallery/flake-2.jpg",
    href: "/services/esd",
  },
  {
    title: "Concrete Coatings",
    description: "Versatile protective coatings for any institutional environment",
    imageSrc: "/images/gallery/neat-2.jpg",
    href: "/services/concrete-coatings",
  },
  {
    title: "Floor Preparation",
    description: "Diamond grinding and shot blasting for proper coating adhesion",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/grinding",
  },
];

const relatedFacilities = [
  {
    title: "Commercial",
    description: "Retail stores, offices, schools & restaurants",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    title: "Industrial",
    description: "Warehouses, factories & distribution centers",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    title: "Healthcare",
    description: "Hospitals, labs, clean rooms & ESD environments",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/facilities/healthcare-epoxy-flooring",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

export default function InstitutionalEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Institutional & Specialty Epoxy Flooring"
        subtitle="High-performance epoxy floor systems engineered for the unique demands of institutional, municipal, and specialty facilities across New England."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Institutional" },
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
              Institutional Epoxy Flooring Built for Durability & Safety
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Institutional and government facilities face a demanding convergence of heavy traffic, chemical exposure, strict safety requirements, and tight maintenance budgets. Fire stations, police departments, gyms, data centers, and other specialty buildings need flooring that performs reliably under conditions that destroy ordinary concrete and standard coatings within months.
              </p>
              <p>
                Standard concrete floors in institutional settings generate dust, absorb chemicals, crack under heavy loads, and become dangerously slippery when wet. These failures create slip-and-fall risks, harbor bacteria in locker rooms and kitchens, allow static discharge in sensitive electronics environments, and project an unprofessional appearance that undermines public confidence.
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
                  {app.title} Epoxy Flooring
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
                  Get a Quote for Your {app.title === "Gyms & Fitness Centers" ? "Gym" : app.title === "Storage Facilities" ? "Storage Facility" : app.title.slice(0, -1)}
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
              Recommended Flooring Systems for Institutional Facilities
            </h2>
            <p className="mt-4 text-base text-muted">
              We match the right coating system to your facility&apos;s specific traffic patterns, chemical exposures, and operational requirements.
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

      {/* Related Facilities */}
      <section className="bg-slate-50 py-16 lg:py-20">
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

      {/* Service Areas */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Service Areas
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Serving Institutional Facilities Across New England
            </h2>
            <p className="mt-4 text-base text-muted">
              Epoxy Designs LLC provides institutional-grade floor coatings to fire stations, police departments, gyms, data centers, and other specialty facilities throughout the region.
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

      {/* CTA */}
      <CTASection
        title="Ready to Upgrade Your Facility?"
        description="Contact us today for a free consultation and estimate on institutional epoxy flooring for your fire station, gym, data center, or other specialty facility."
      />
    </main>
  );
}
