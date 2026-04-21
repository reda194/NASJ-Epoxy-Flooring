import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Layers,
  ShieldCheck,
  Truck,
  Wrench,
  Footprints,
  Factory,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sand Broadcast Anti-Slip Epoxy Flooring | Epoxy Designs, LLC",
  description:
    "Anti-slip epoxy flooring with sand broadcast aggregate for maximum traction. Engineered for warehouses & industrial facilities. Get a free estimate today!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/sand",
  },
};

const benefits = [
  {
    icon: Layers,
    title: "High-Build System",
    description:
      "High-build, structurally reinforced system with added thickness and durability.",
  },
  {
    icon: Footprints,
    title: "Maximum Slip Resistance",
    description:
      "Maximum slip resistance for safety in wet, oily, or high-traffic areas.",
  },
  {
    icon: Truck,
    title: "Heavy Load Capacity",
    description:
      "Handles forklift and heavy rolling loads without excessive wear.",
  },
  {
    icon: Wrench,
    title: "Compressive Strength",
    description:
      "Increased compressive and wear strength compared to standard coatings.",
  },
  {
    icon: ShieldCheck,
    title: "Surface Correction",
    description:
      "Corrects minor surface irregularities for a more uniform finish.",
  },
  {
    icon: Factory,
    title: "Industrial-Grade",
    description:
      "Built for the toughest industrial environments and demanding conditions.",
  },
];

const features = [
  {
    title: "Silica Sand Aggregate",
    description:
      "Graded silica sand broadcast into epoxy for a dense, reinforced, high-build coating system with superior strength.",
  },
  {
    title: "Maximum Slip Resistance",
    description:
      "Adjustable texture from grit size and broadcast method delivers the ideal level of traction for safety-critical areas.",
  },
  {
    title: "Industrial-Grade Strength",
    description:
      "Engineered to withstand forklift traffic, rolling loads, heavy impact, chemical exposure, and constant abrasion.",
  },
];

const relatedServices = [
  {
    title: "Quartz Epoxy",
    description:
      "Decorative quartz aggregate broadcast for a colorful, slip-resistant surface with excellent durability.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Slurry Coat",
    description:
      "A high-build, aggregate-reinforced coating system that delivers enhanced durability and slip resistance.",
    imageSrc: "/images/gallery/slurry-produce.jpg",
    href: "/services/slurry",
  },
  {
    title: "Urethane Cement",
    description:
      "Heavy-duty cementitious urethane hybrid engineered for extreme thermal, chemical, and physical demands.",
    imageSrc: "/images/gallery/urethane-cement.jpg",
    href: "/services/urethane-cement",
  },
];

const faqItems = [
  {
    question: "What is sand broadcast epoxy flooring?",
    answer:
      "Sand broadcast epoxy flooring is an industrial-grade system where graded silica sand is broadcast into wet epoxy resin to create a thick, reinforced, highly textured surface. It is one of the most durable flooring systems available, designed for extreme wear and maximum traction.",
  },
  {
    question: "Where is sand broadcast epoxy used?",
    answer:
      "Sand epoxy systems are commonly used in manufacturing plants, loading docks, mechanical rooms, equipment bays, warehouses, and any environment exposed to forklift traffic, rolling loads, impact, and abrasion.",
  },
  {
    question: "How does sand epoxy differ from quartz epoxy?",
    answer:
      "While both use aggregate, sand broadcast systems focus on performance and durability with natural silica sand. Quartz systems use colored quartz granules that combine decorative aesthetics with functional strength. Sand systems are typically chosen for purely performance-driven environments.",
  },
  {
    question: "Is sand broadcast epoxy slippery when wet?",
    answer:
      "No. The textured surface created by the sand aggregate provides excellent slip resistance, even in wet or oily conditions. The level of texture can be adjusted based on grit size and broadcast method to achieve the desired traction.",
  },
];

export default function SandPage() {
  return (
    <main>
      <PageHero
        title="Sand Broadcast Epoxy"
        subtitle="A high-build, industrial-strength coating system with silica sand aggregate — engineered for maximum durability, traction, and performance."
        backgroundImage="/images/gallery/sand-broadcast-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Flooring Systems", href: "/services" },
          { label: "Sand Broadcast" },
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

      {/* Why Sand Broadcast */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Sand Broadcast
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Built for the Toughest Environments
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Sand epoxy flooring systems incorporate graded silica sand into
                  an epoxy base coat to create a high-build, extremely durable,
                  and slip-resistant surface. Unlike decorative quartz systems
                  that focus on color blends and aesthetics, sand systems are
                  typically designed for performance-driven environments where
                  safety, strength, and longevity are the primary goals. The sand
                  aggregate is broadcast into the wet epoxy and then sealed with
                  additional resin coats, forming a dense, reinforced flooring
                  system capable of handling heavy use.
                </p>
                <p>
                  Sand-filled epoxy systems are commonly used in industrial and
                  commercial settings such as manufacturing plants, loading
                  docks, mechanical rooms, equipment bays, and warehouses.
                  Because the sand creates added thickness and structure within
                  the coating, these systems are ideal for areas exposed to
                  forklift traffic, rolling loads, impact, and abrasion. The
                  textured surface can also be adjusted depending on the grit
                  size and broadcast method to achieve the desired level of slip
                  resistance.
                </p>
                <p>
                  One of the key advantages of sand epoxy systems is their
                  ability to build thickness and correct minor surface
                  irregularities. The added aggregate increases compressive
                  strength and improves wear resistance, making the system more
                  robust than standard neat epoxy applications. In environments
                  where chemical exposure, heavy traffic, or constant moisture
                  are present, sand systems provide enhanced durability and
                  structural reinforcement.
                </p>
                <p>
                  Ultimately, sand epoxy flooring is a high-performance solution
                  engineered for strength and safety. While it may not offer the
                  decorative appeal of metallic or flake systems, it excels in
                  demanding industrial environments where durability and traction
                  are critical. When installed over properly prepared concrete
                  with the appropriate surface profile and moisture mitigation, a
                  sand system delivers a resilient, long-lasting floor designed
                  to withstand the toughest conditions.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/sand-broadcast-1.jpg"
                alt="Sand broadcast epoxy floor with silica aggregate"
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

      {/* Features */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              What You Get
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Sand Broadcast Features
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
              Explore other flooring systems that may be right for your project.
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
        description="Contact us today for a free consultation and estimate on your sand broadcast epoxy project."
      />
    </main>
  );
}
