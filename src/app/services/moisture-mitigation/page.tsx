import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Droplets,
  ShieldAlert,
  Thermometer,
  Eye,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Moisture Mitigation for Epoxy Floors New England | Epoxy Designs, LLC",
  description:
    "Vapor barrier flooring systems to prevent epoxy delamination & coating failure. Professional moisture mitigation across New England. Request a free quote!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/moisture-mitigation",
  },
};

const benefits = [
  {
    icon: Droplets,
    title: "Vapor Barrier Protection",
    description:
      "High-performance vapor barrier epoxy primers that seal the slab and control moisture transmission.",
  },
  {
    icon: ShieldAlert,
    title: "Prevents Delamination",
    description:
      "Prevents bubbling, blistering, and delamination caused by trapped moisture vapor pressure.",
  },
  {
    icon: Thermometer,
    title: "Moisture-Tolerant Systems",
    description:
      "Specialized coating systems designed to perform even in high-moisture environments.",
  },
  {
    icon: Eye,
    title: "Substrate Evaluation",
    description:
      "Thorough assessment of concrete slab condition, history, and moisture levels before installation.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Performance",
    description:
      "Protects the integrity of your entire flooring system for years of reliable performance.",
  },
  {
    icon: FlaskConical,
    title: "ASTM F2170 Testing",
    description:
      "Industry-standard in-situ relative humidity testing to accurately measure internal slab moisture.",
  },
];

const features = [
  {
    title: "Vapor Barriers",
    description:
      "High-performance vapor barrier epoxy primers that seal the slab and control moisture transmission.",
  },
  {
    title: "Moisture-Tolerant Coatings",
    description:
      "Specialized coating systems designed to perform even in high-moisture environments.",
  },
  {
    title: "Substrate Evaluation",
    description:
      "Thorough assessment of your concrete slab condition, history, and moisture levels before installation.",
  },
];

const failureRisks = [
  {
    title: "Bubbling & Blistering",
    description:
      "Trapped moisture vapor pushes up through the coating",
  },
  {
    title: "Delamination",
    description:
      "Epoxy separates from the concrete surface entirely",
  },
  {
    title: "Bond Loss",
    description:
      "Coating loses adhesion and begins to peel or flake",
  },
  {
    title: "Mold & Mildew",
    description:
      "Moisture creates ideal conditions for microbial growth",
  },
  {
    title: "Discoloration",
    description:
      "Water stains and white spots appear under the surface",
  },
  {
    title: "Complete Failure",
    description:
      "Entire coating system fails prematurely, requiring costly redo",
  },
];

const relatedServices = [
  {
    title: "Concrete Grinding",
    description:
      "Professional diamond grinding for optimal surface preparation and maximum epoxy adhesion.",
    imageSrc: "/images/concrete-grinding-hero.jpg",
    href: "/services/grinding",
  },
  {
    title: "Coating Removal",
    description:
      "Professional removal of existing coatings, adhesives, and flooring materials for a clean foundation.",
    imageSrc: "/images/removal-hero.jpg",
    href: "/services/removal",
  },
  {
    title: "Floor Preparation",
    description:
      "Complete surface preparation services — grinding, repair, and priming for lasting results.",
    imageSrc: "/images/concrete-grinding-hero.jpg",
    href: "/services/floor-preparation",
  },
];

const faqItems = [
  {
    question: "What is moisture mitigation for epoxy floors?",
    answer:
      "Moisture mitigation is the process of testing for and controlling moisture vapor transmission through concrete slabs before applying epoxy coatings. It involves installing vapor barrier primers or moisture-blocking systems to prevent coating failure caused by hydrostatic pressure.",
  },
  {
    question: "How do you test for moisture in concrete?",
    answer:
      "We use in-situ relative humidity testing (ASTM F2170) to measure internal slab moisture content. This test determines whether the slab is within acceptable limits for a standard epoxy system or if moisture mitigation is required.",
  },
  {
    question: "What happens if you skip moisture mitigation?",
    answer:
      "Skipping moisture testing and mitigation can lead to bubbling, blistering, delamination, bond loss, mold growth, discoloration, and complete system failure. Repairs are significantly more expensive than proper mitigation upfront.",
  },
  {
    question: "What causes moisture problems in concrete?",
    answer:
      "Moisture problems typically originate from ground moisture without a proper vapor barrier beneath the slab, high water tables, and environmental humidity during curing. Older buildings often lack an intact underslab vapor barrier, allowing groundwater vapor to migrate freely through the concrete.",
  },
];

export default function MoistureMitigationPage() {
  return (
    <main>
      <PageHero
        title="Moisture Mitigation"
        subtitle="Protect your epoxy investment from the #1 hidden threat — moisture vapor. We test, diagnose, and solve moisture issues before they become costly failures."
        backgroundImage="/images/moisture-mitigation-hero.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Floor Preparation", href: "/services" },
          { label: "Moisture Mitigation" },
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

      {/* Why It Matters */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why It Matters
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                The Hidden Threat Beneath Your Floor
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Moisture mitigation is the process of controlling and managing
                  moisture vapor that moves through a concrete slab before
                  installing a flooring system such as epoxy. Concrete is not
                  waterproof; it is a porous material that absorbs and releases
                  moisture continuously. Even if a slab looks dry on the surface,
                  moisture vapor can still be traveling upward from the ground
                  beneath it. This movement is called moisture vapor transmission
                  (MVT), and if it is not properly addressed, it can create
                  significant pressure beneath a coating system.
                </p>
                <p>
                  Moisture problems typically originate from three main sources:
                  ground moisture without a proper vapor barrier beneath the
                  slab, high water tables, and environmental humidity during
                  curing. Older buildings often lack an intact underslab vapor
                  barrier, allowing groundwater vapor to migrate freely through
                  the concrete. Even newer slabs can experience issues if the
                  vapor barrier was punctured during construction or improperly
                  installed.
                </p>
                <p>
                  When elevated moisture levels are detected, a moisture
                  mitigation system is installed before the decorative or
                  protective epoxy layers. This usually involves a specialized
                  two-component epoxy vapor barrier primer designed to tolerate
                  and block higher moisture vapor emission rates. These products
                  penetrate deeply into the concrete, seal the pores, and create
                  a dense, impermeable layer that resists hydrostatic pressure.
                </p>
                <p>
                  Ultimately, investing in moisture mitigation is about risk
                  management and longevity. Epoxy flooring is a premium,
                  multi-layer system designed to perform for years under traffic,
                  impact, and environmental stress. Installing it without
                  verifying and controlling moisture is like building on an
                  unstable foundation. A properly tested and installed epoxy
                  vapor barrier system provides stability, durability, aesthetic
                  consistency, and peace of mind.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/moisture-mitigation-hero.jpg"
                alt="Moisture mitigation for epoxy flooring"
                width={600}
                height={450}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Without It */}
      <section className="bg-red-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-red-600">
            What Happens Without It?
          </p>
          <h3 className="mt-2 text-center font-heading text-2xl font-bold text-navy">
            Skipping Moisture Mitigation Can Lead To:
          </h3>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {failureRisks.map((risk) => (
              <div
                key={risk.title}
                className="rounded-xl border border-red-200 bg-white p-6"
              >
                <h4 className="font-heading text-base font-bold text-red-700">
                  {risk.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {risk.description}
                </p>
              </div>
            ))}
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

      {/* Features */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Solutions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Moisture Mitigation Services
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-white p-6 text-center"
              >
                <h3 className="font-heading text-lg font-bold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-16 lg:py-20">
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
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Related Services
            </h2>
            <p className="mt-4 text-base text-muted">
              Explore other floor preparation services for your project.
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
        title="Don't Risk Coating Failure"
        description="Let us test and address moisture issues before they become expensive problems. Free consultations available."
      />
    </main>
  );
}
