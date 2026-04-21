import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Wrench,
  Car,
  CircleDot,
  Sparkles,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Automotive Epoxy Flooring | Auto Shop & Service Bay Floor Coatings | Epoxy Designs, LLC",
  description:
    "Heavy-duty automotive epoxy flooring for service bays, repair shops, tire centers & detail bays. Chemical-resistant, anti-slip coatings built for New England auto facilities. Free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/automotive-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Wrench,
    title: "Service Bays",
    id: "service-bays",
    description:
      "Automotive service bays endure relentless exposure to motor oil, transmission fluid, antifreeze, and hydraulic fluid on a daily basis. Our high-build flake epoxy and quartz broadcast floor systems create an impervious barrier that prevents these chemicals from penetrating the concrete substrate, eliminating permanent staining and structural deterioration over time. The anti-slip aggregate profiles we incorporate into service bay coatings maintain reliable traction even when floors are coated with oil films or wet from vehicle runoff.",
    benefits: [
      "Resists motor oil, hydraulic fluid & antifreeze",
      "Anti-slip texture for oil-film and wet conditions",
      "Withstands constant vehicle rolling loads",
      "Prevents fluid migration into concrete substrate",
    ],
  },
  {
    icon: Car,
    title: "Repair Shops",
    id: "repair-shops",
    description:
      "General repair shops handle everything from brake jobs to engine overhauls, meaning floors are regularly exposed to brake fluid, power steering fluid, gear oil, and aggressive solvents like parts-cleaner and carburetor spray. Our chemical-resistant neat epoxy and flake epoxy coatings are formulated to shrug off these harsh substances without softening, discoloring, or delaminating. Anti-slip performance is critical in repair environments where spills are inevitable and fast-paced work leaves little time for immediate cleanup.",
    benefits: [
      "Resists brake fluid, solvents & parts cleaners",
      "Impact resistant for dropped tools and heavy jacks",
      "Anti-slip aggregate for fast-paced environments",
      "Reflects lighting for better diagnostic visibility",
    ],
  },
  {
    icon: CircleDot,
    title: "Tire Centers",
    id: "tire-centers",
    description:
      "Tire centers present a unique combination of flooring challenges: rubber scuff marks from tire mounting and balancing, tire lubricant and bead sealant spills, and heavy rolling loads from stacked tire inventory and vehicle movement. Our flake epoxy coatings resist rubber marking and make scuff removal as simple as routine mopping. The high-traffic lanes between mounting stations, alignment racks, and storage areas require a coating system that can handle concentrated foot and vehicle traffic without wearing through.",
    benefits: [
      "Resists rubber scuffs and tire lubricant spills",
      "Heavy-duty film resists directional tire wear",
      "Consistent anti-slip traction in all conditions",
      "Easy scuff removal with routine mopping",
    ],
  },
  {
    icon: Sparkles,
    title: "Detail Bays",
    id: "detail-bays",
    description:
      "Auto detail bays operate in a perpetually wet environment where water, soap, wax residue, and specialty cleaning solvents saturate the floor throughout the workday. Our neat epoxy coatings create a fully waterproof, non-porous surface that prevents moisture from seeping into the concrete and eliminates the mold and mildew growth common in poorly sealed detail facilities. Chemical exposure in detail bays ranges from mild car wash soaps to aggressive wheel acid cleaners, tar removers, and solvent-based polishing compounds.",
    benefits: [
      "Fully waterproof for perpetually wet environments",
      "Resists wheel acid, tar removers & polishing compounds",
      "Slope-to-drain profiles for efficient water removal",
      "Sealed cove base prevents mold at wall junctions",
    ],
  },
];

const recommendedSystems = [
  {
    title: "Flake Epoxy",
    description: "Decorative vinyl flake broadcast for textured, chemical-resistant coverage ideal for customer-facing auto areas.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Quartz Epoxy",
    description: "Colored quartz aggregate broadcast for maximum slip resistance and heavy-duty chemical protection in service bays.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Neat Epoxy",
    description: "Solid-color, high-build epoxy for a seamless finish that resists oils, fuels, and hydraulic fluids.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "Sand Broadcast",
    description: "Silica sand aggregate for aggressive anti-slip texture in wet, oily automotive environments.",
    imageSrc: "/images/gallery/flake-2.jpg",
    href: "/services/sand",
  },
  {
    title: "Floor Grinding",
    description: "Diamond grinding to profile concrete for maximum coating adhesion in automotive facilities.",
    imageSrc: "/images/gallery/neat-2.jpg",
    href: "/services/grinding",
  },
  {
    title: "Moisture Mitigation",
    description: "Vapor barrier systems to prevent coating failure caused by subsurface moisture in service bays.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/moisture-mitigation",
  },
];

const relatedFacilities = [
  {
    title: "Commercial",
    description: "Auto dealerships, showrooms & customer-facing service areas",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    title: "Industrial",
    description: "Loading docks, warehouses & heavy equipment environments",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    title: "Residential",
    description: "Home garages & workshops for car enthusiasts",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/facilities/residential-epoxy-flooring",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

export default function AutomotiveEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Automotive Epoxy Flooring"
        subtitle="Heavy-duty, chemical-resistant epoxy floor coatings engineered for auto shops, service bays, repair facilities, and detail centers across New England. Built to handle oils, brake fluid, hydraulic fluid, solvents, and constant vehicle traffic."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Automotive" },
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
              Heavy-Duty Epoxy Flooring Built for Automotive Environments
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Automotive facilities subject their floors to one of the harshest chemical environments in any industry. Motor oil, brake fluid, transmission fluid, antifreeze, battery acid, and aggressive degreasers attack unprotected concrete daily, causing permanent staining, surface degradation, and safety hazards that no amount of cleaning can reverse.
              </p>
              <p>
                Standard concrete sealers and paint-grade coatings fail quickly in these conditions, peeling away under chemical exposure and heavy vehicle traffic within months. Professional-grade epoxy and polyaspartic coating systems are specifically formulated to resist the full spectrum of automotive chemicals while providing the abrasion resistance needed to handle tire traffic, rolling tool carts, and dropped equipment day after day.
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
              Recommended Coating Systems for Automotive Facilities
            </h2>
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
              Automotive Epoxy Flooring Across New England
            </h2>
            <p className="mt-4 text-base text-muted">
              Epoxy Designs LLC provides professional automotive epoxy flooring installations throughout New England. From independent repair shops to multi-bay dealership service centers, we deliver coatings that perform.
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
        title="Protect Your Automotive Facility Floor"
        description="Get a free consultation and estimate for a chemical-resistant, anti-slip epoxy floor coating tailored to your auto shop, service bay, or detail center."
      />
    </main>
  );
}
