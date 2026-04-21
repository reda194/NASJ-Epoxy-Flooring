import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Hospital,
  Stethoscope,
  FlaskConical,
  HeartPulse,
  Wind,
  PawPrint,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Healthcare Epoxy Flooring | Hospitals, Labs & Clean Rooms | Epoxy Designs, LLC",
  description:
    "Seamless, sanitary epoxy flooring for hospitals, clinics, laboratories, operating rooms, clean rooms & veterinary facilities. Infection-control-ready surfaces across New England.",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/healthcare-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Hospital,
    title: "Hospitals",
    id: "hospitals",
    description:
      "Hospitals demand flooring that can endure around-the-clock foot traffic, rolling equipment loads, and constant exposure to disinfectants and biohazardous spills without degrading. Our seamless epoxy systems eliminate grout lines and joints where bacteria can harbor, creating a monolithic surface that infection-control teams can sanitize rapidly between patient encounters. Integrated cove base transitions carry the coating up the wall perimeter, eliminating the gap between floor and wall where moisture and pathogens typically accumulate.",
    benefits: [
      "Seamless surface prevents bacterial harborage",
      "Chemical resistant to hospital-grade disinfectants",
      "Slip-resistant for patient and staff safety",
      "Low-VOC formulations for occupied spaces",
    ],
  },
  {
    icon: Stethoscope,
    title: "Clinics",
    id: "clinics",
    description:
      "Outpatient clinics, urgent care centers, and specialty medical practices require flooring that projects a clean, professional image while standing up to steady patient flow throughout the day. Our neat epoxy systems deliver a smooth, high-gloss finish in a wide range of colors that align with your brand and create a welcoming atmosphere for patients.",
    benefits: [
      "Hygienic seamless surface for exam rooms",
      "Easy to clean and sanitize between patients",
      "Professional appearance patients trust",
      "Durable under rolling equipment and foot traffic",
    ],
  },
  {
    icon: FlaskConical,
    title: "Laboratories",
    id: "laboratories",
    description:
      "Diagnostic, research, and pharmaceutical laboratories expose floors to an aggressive range of acids, solvents, reagents, and biological materials that destroy conventional flooring in a matter of months. Our urethane cement systems provide extreme chemical resistance and can withstand thermal shock from autoclaves and steam cleaning without cracking or delaminating. For labs handling sensitive electronics or volatile compounds, we offer ESD (electrostatic dissipative) flooring that safely channels static buildup to a grounded system.",
    benefits: [
      "Chemical resistant to reagents and solvents",
      "ESD-safe options for sensitive equipment",
      "Seamless surface prevents contamination",
      "Easy decontamination and maintenance",
    ],
  },
  {
    icon: HeartPulse,
    title: "Operating Rooms",
    id: "operating-rooms",
    description:
      "Operating rooms require flooring that meets the highest standards of sterility, chemical resistance, and electrostatic safety. Our ESD epoxy systems are specifically engineered for surgical suites where flammable anesthetic gases demand a conductive floor that prevents dangerous static discharge while maintaining a completely impervious surface for rapid decontamination.",
    benefits: [
      "Sterile, non-porous monolithic surface",
      "Conductive flooring for ESD protection",
      "Resists blood, bodily fluids & surgical chemicals",
      "Seamless joints eliminate contamination risk",
    ],
  },
  {
    icon: Wind,
    title: "Clean Rooms",
    id: "clean-rooms",
    description:
      "Clean rooms used in pharmaceutical compounding, medical device manufacturing, and biotech research demand flooring that contributes zero particulates to the controlled environment. Our high-build neat epoxy systems produce a non-shedding, non-porous surface that will not release dust or fibers even under heavy cart traffic and repetitive chemical washdowns.",
    benefits: [
      "Meets ISO cleanroom particle standards",
      "Static-dissipative for ESD-sensitive environments",
      "Zero-joint seamless surface",
      "Compatible with rigorous decontamination protocols",
    ],
  },
  {
    icon: PawPrint,
    title: "Veterinary Facilities",
    id: "veterinary-facilities",
    description:
      "Veterinary hospitals, emergency animal clinics, and boarding facilities face a unique combination of challenges including animal waste, aggressive disinfectants, claw abrasion, and heavy kennel equipment loads. Our urethane cement flooring provides the chemical resistance and impact durability that veterinary environments require, all in a completely seamless surface that eliminates harboring points for bacteria, parasites, and odors.",
    benefits: [
      "Resists animal waste, urine & cleaning chemicals",
      "Slip-resistant for animal and staff safety",
      "Seamless surface prevents odor absorption",
      "Easy to hose down and sanitize daily",
    ],
  },
];

const recommendedSystems = [
  {
    title: "Neat Epoxy",
    description: "High-gloss, seamless coating for corridors, patient rooms, and clinical areas requiring a clean, professional surface.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "ESD Flooring",
    description: "Electrostatic dissipative systems for operating rooms, laboratories, and data-sensitive areas requiring static control.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/esd",
  },
  {
    title: "Urethane Cement",
    description: "Maximum chemical and thermal resistance for laboratories, sterile processing, and veterinary surgical areas.",
    imageSrc: "/images/gallery/neat-2.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "Cove Base",
    description: "Integral wall-to-floor transitions that eliminate bacterial harborage points and support infection control.",
    imageSrc: "/images/gallery/flake-2.jpg",
    href: "/services/cove-base",
  },
  {
    title: "Slurry Systems",
    description: "Textured, slip-resistant coatings for wet areas including operating rooms, wash stations, and decontamination zones.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/slurry",
  },
  {
    title: "Moisture Mitigation",
    description: "Vapor barrier systems for older hospital wings and below-grade facilities with elevated slab moisture.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/moisture-mitigation",
  },
];

const relatedFacilities = [
  {
    title: "Food & Beverage",
    description: "USDA & FDA compliant flooring for dietary and food production areas",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/facilities/food-beverage-epoxy-flooring",
  },
  {
    title: "Institutional",
    description: "Data centers, mechanical rooms & ESD-critical environments",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/institutional-epoxy-flooring",
  },
  {
    title: "Commercial",
    description: "Offices, schools & daycares with hygiene requirements",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/facilities/commercial-epoxy-flooring",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

export default function HealthcareEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Healthcare Epoxy Flooring"
        subtitle="Seamless, sanitary, and chemical-resistant epoxy flooring systems designed for the demanding requirements of healthcare environments. From hospital corridors to sterile operating rooms, we install high-performance surfaces that support infection control and withstand rigorous daily cleaning protocols."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Healthcare" },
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
              Healthcare Epoxy Flooring Built for Infection Control & Safety
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Healthcare facilities face some of the most demanding flooring requirements of any industry. Floors must withstand constant exposure to hospital-grade disinfectants, biohazardous spills, and around-the-clock foot and equipment traffic while maintaining a seamless, sanitary surface that supports infection control protocols. Traditional flooring materials like VCT, sheet vinyl, and ceramic tile introduce grout lines, seams, and joints where bacteria, fungi, and pathogens can harbor — creating a direct threat to patient safety.
              </p>
              <p>
                Every crack, joint, or failed seam in a healthcare floor is a potential harborage point for hospital-acquired infections (HAIs) that cost facilities millions annually and put patients at risk. Epoxy Designs LLC installs high-performance neat epoxy, ESD, and urethane cement systems purpose-built for healthcare environments.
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
                  Get a Quote for Your {app.title === "Veterinary Facilities" ? "Vet Facility" : app.title.slice(0, -1)}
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
              Our Systems
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Recommended Flooring Systems for Healthcare Facilities
            </h2>
            <p className="mt-4 text-base text-muted">
              We match the right coating system to your facility&apos;s specific infection control requirements, chemical exposures, and regulatory standards.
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
              Healthcare Epoxy Flooring Across New England
            </h2>
            <p className="mt-4 text-base text-muted">
              Epoxy Designs LLC provides infection-control-ready flooring installations for healthcare facilities throughout the New England region.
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
        title="Upgrade Your Healthcare Facility's Flooring"
        description="Contact us today for a free on-site consultation. We work around your operational schedule to deliver seamless, sanitary flooring with minimal disruption."
      />
    </main>
  );
}
