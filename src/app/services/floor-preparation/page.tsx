import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  ShieldCheck,
  Wrench,
  Droplets,
  Search,
  Layers,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Epoxy Floor Preparation Services New England | Epoxy Designs, LLC",
  description:
    "Concrete grinding, coating removal & moisture mitigation for lasting epoxy floors. Professional surface preparation in New England. Get a free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/floor-preparation",
  },
};

const benefits = [
  {
    icon: ShieldCheck,
    title: "Prevents Coating Failure",
    description:
      "Prevents coating failure, peeling, and delamination by ensuring proper substrate preparation.",
  },
  {
    icon: Layers,
    title: "Mechanical Bond",
    description:
      "Creates proper mechanical bond for long-term adhesion between epoxy and concrete.",
  },
  {
    icon: Wrench,
    title: "Contaminant Removal",
    description:
      "Removes oils, sealers, paints, and contaminants that interfere with epoxy adhesion.",
  },
  {
    icon: Droplets,
    title: "Moisture Management",
    description:
      "Addresses moisture issues before they cause bubbling, blistering, or delamination.",
  },
  {
    icon: Clock,
    title: "Extended Lifespan",
    description:
      "Extends the lifespan of your epoxy flooring system with proper foundational preparation.",
  },
  {
    icon: Search,
    title: "Smooth Surface",
    description:
      "Levels imperfections for a smooth finished surface and professional final appearance.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Inspection & Testing",
    description:
      "We assess slab conditions including moisture levels, existing coatings, cracks, and surface hardness to determine the right preparation strategy.",
  },
  {
    step: "02",
    title: "Grinding & Profiling",
    description:
      "Industrial diamond grinders create a CSP 2–4 profile, removing contaminants and opening the concrete pores for optimal adhesion.",
  },
  {
    step: "03",
    title: "Repair & Patching",
    description:
      "Cracks, joints, spalling, and surface defects are filled and repaired with epoxy-compatible patching compounds for a smooth, uniform substrate.",
  },
  {
    step: "04",
    title: "Final Prep & Priming",
    description:
      "The surface is vacuumed clean, moisture barriers are applied if needed, and a penetrating primer locks into the concrete to anchor the coating system.",
  },
];

const prepServices = [
  {
    title: "Concrete Grinding",
    description:
      "Diamond grinding creates the ideal Concrete Surface Profile (CSP) for maximum epoxy adhesion. We remove laitance, contaminants, and old sealers to open the concrete pores for deep penetration.",
    href: "/services/grinding",
  },
  {
    title: "Coating Removal",
    description:
      "Complete removal of existing coatings, paints, sealers, adhesives, and failed epoxy systems. We restore the concrete to a clean, bondable substrate ready for a new coating.",
    href: "/services/removal",
  },
  {
    title: "Moisture Mitigation",
    description:
      "Vapor barrier and moisture mitigation systems that prevent hydrostatic pressure from compromising your epoxy floor. Critical for slabs on grade and below-grade installations.",
    href: "/services/moisture-mitigation",
  },
];

const relatedServices = [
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
      "Decorative color flake broadcast into epoxy for a customized, slip-resistant surface with excellent durability.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Metallic Epoxy",
    description:
      "Stunning 3D metallic floor coating with custom swirl effects and a high-gloss, mirror-like finish.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
];

const faqItems = [
  {
    question: "Why is floor preparation important for epoxy?",
    answer:
      "Floor preparation is the most critical step in any epoxy flooring project because it determines how well the coating bonds to the concrete. Without proper preparation, epoxy can peel, bubble, or delaminate, leading to premature coating failure and costly repairs.",
  },
  {
    question: "What does floor preparation include?",
    answer:
      "Proper floor preparation involves assessing slab condition, mechanically grinding the surface to the correct Concrete Surface Profile (CSP), repairing cracks and defects, addressing moisture issues, and applying a penetrating primer. Each step builds on the previous one for a durable system.",
  },
  {
    question: "What is a Concrete Surface Profile (CSP)?",
    answer:
      "CSP is a standardized measurement defined by the International Concrete Repair Institute (ICRI) that describes the roughness of a prepared concrete surface. Most epoxy systems require a CSP between 2 and 4 for proper adhesion.",
  },
  {
    question: "How do you test for moisture in concrete?",
    answer:
      "We use industry-standard in-situ relative humidity testing (ASTM F2170) to measure internal slab moisture content. This determines whether the slab is within acceptable limits for a standard epoxy system or if moisture mitigation is needed.",
  },
];

export default function FloorPreparationPage() {
  return (
    <main>
      <PageHero
        title="Floor Preparation Services"
        subtitle="The most critical step in any epoxy flooring project. Proper surface preparation is the difference between a floor that lasts 15+ years and one that fails in months."
        backgroundImage="/images/concrete-grinding-hero.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Surface Preparation", href: "/services" },
          { label: "Floor Preparation" },
        ]}
      />

      {/* Why It Matters */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why It Matters
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                The Foundation of Every Lasting Epoxy Floor
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Epoxy coatings do not bond to smooth, sealed, or contaminated
                  concrete. They require a properly prepared substrate with a
                  mechanical profile that allows the material to anchor into the
                  slab. Without correct preparation, even the highest-quality
                  epoxy will sit on the surface rather than bonding into it —
                  leading to peeling, bubbling, and delamination within months.
                </p>
                <p>
                  Proper floor preparation involves several key steps: assessing
                  the slab condition, mechanically grinding the surface to the
                  correct Concrete Surface Profile (CSP), repairing cracks and
                  defects, addressing any moisture issues, and applying a
                  penetrating primer. Each step builds on the previous one to
                  create a substrate that will support a durable, long-lasting
                  epoxy system.
                </p>
                <p>
                  Moisture is one of the most common causes of epoxy floor
                  failure. Concrete is porous, and moisture vapor can migrate
                  through the slab from the ground below, creating hydrostatic
                  pressure beneath the coating. This pressure causes bubbling,
                  blistering, and eventually full delamination. We test every slab
                  for moisture before installation and apply vapor mitigation
                  systems when needed to prevent these failures.
                </p>
                <p>
                  Our preparation process uses industrial-grade diamond grinders,
                  HEPA-filtered dust collection systems, and professional-grade
                  repair compounds. We don&apos;t take shortcuts — because the
                  longevity of your entire flooring system depends on what happens
                  before the first coat of epoxy is ever applied.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/concrete-grinding-hero.jpg"
                alt="Floor preparation and concrete grinding"
                width={600}
                height={450}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <h3 className="text-center font-heading text-2xl font-bold text-navy">
            Key Benefits
          </h3>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-border bg-white p-6"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <benefit.icon className="size-5" />
                </div>
                <h4 className="mt-4 font-heading text-base font-bold text-navy">
                  {benefit.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Step by Step
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Our Preparation Process
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="relative rounded-xl border border-border bg-white p-6"
              >
                <span className="text-3xl font-bold text-primary/20">
                  {step.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floor Preparation Services */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Services
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Floor Preparation Services
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {prepServices.map((service) => (
              <div
                key={service.title}
                className="rounded-xl border border-border bg-white p-6 text-center"
              >
                <h3 className="font-heading text-lg font-bold text-navy">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-navy">
            Frequently Asked Questions
          </h2>
          <div className="mt-10">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Related Services
            </h2>
            <p className="mt-4 text-base text-muted">
              Explore our flooring systems to find the right solution for your
              project.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service) => (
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

      {/* CTA */}
      <CTASection
        title="Ready to Get Started?"
        description="Contact us today for a free consultation and estimate on your floor preparation project."
      />
    </main>
  );
}
