import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Layers,
  ShieldCheck,
  Wrench,
  Droplets,
  ShieldAlert,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Cove Base - Seamless Wall-to-Floor | Epoxy Designs, LLC",
  description:
    "Seamless wall-to-floor transition with epoxy cove base systems. Eliminates joints for a sanitary finish. Serving New England. Request a free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/cove-base",
  },
};

const benefits = [
  {
    icon: Layers,
    title: "Seamless Transition",
    description:
      "Seamless, monolithic floor-to-wall transition with no joints or gaps.",
  },
  {
    icon: ShieldCheck,
    title: "Eliminates Bacteria Traps",
    description:
      "Eliminates joints where bacteria can accumulate for improved hygiene.",
  },
  {
    icon: Wrench,
    title: "Easy Cleaning",
    description:
      "Allows for easier cleaning and wash-down procedures in any environment.",
  },
  {
    icon: Droplets,
    title: "Prevents Moisture Intrusion",
    description:
      "Prevents moisture intrusion and mold growth at the vulnerable floor-to-wall joint.",
  },
  {
    icon: ShieldAlert,
    title: "Impact Protection",
    description:
      "Reduces impact damage along room perimeters from carts, equipment, and traffic.",
  },
  {
    icon: Star,
    title: "Professional Appearance",
    description:
      "Professional, integrated finished appearance that completes the flooring system.",
  },
];

const features = [
  {
    title: "Seamless Transition",
    description:
      "Monolithic resinous surface extending from floor to wall with no joints, gaps, or seams where contaminants can hide.",
  },
  {
    title: "Sanitary & Cleanable",
    description:
      "Eliminates the 90-degree floor-to-wall angle, preventing debris buildup and allowing easy cleaning and wash-down.",
  },
  {
    title: "Moisture Protection",
    description:
      "Seals the vulnerable floor-to-wall joint, preventing water intrusion, mold growth, and structural damage.",
  },
];

const relatedServices = [
  {
    title: "Urethane Cement",
    description:
      "A heavy-duty cementitious urethane hybrid system engineered for extreme thermal, chemical, and physical demands.",
    imageSrc: "/images/gallery/urethane-cement.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "Neat Epoxy",
    description:
      "A solid-color, high-performance coating system offering a clean, professional finish with excellent chemical and abrasion resistance.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "Moisture Mitigation",
    description:
      "Vapor barrier and moisture mitigation systems that prevent hydrostatic pressure from compromising your epoxy floor.",
    imageSrc: "/images/moisture-mitigation-hero.jpg",
    href: "/services/moisture-mitigation",
  },
];

const faqItems = [
  {
    question: "What is an epoxy cove base?",
    answer:
      "An epoxy cove base is a seamless, curved transition between the floor and the wall, created with resinous material. It eliminates the joint where the floor meets the wall, preventing moisture, bacteria, and contaminants from accumulating in that critical area.",
  },
  {
    question: "How tall is an epoxy cove base?",
    answer:
      "Epoxy cove base is typically formed 4 to 6 inches up the wall, but can extend higher depending on project requirements and sanitation standards.",
  },
  {
    question: "Where is epoxy cove base used?",
    answer:
      "Cove base is most commonly used in commercial kitchens, healthcare facilities, laboratories, restrooms, locker rooms, food processing areas, breweries, and industrial plants where hygiene and cleanability are critical.",
  },
  {
    question: "Is epoxy cove base better than vinyl base?",
    answer:
      "Yes. Unlike traditional rubber or vinyl base that is glued to the wall, epoxy cove base is formed directly from the resinous material and creates a continuous, monolithic surface with no joints, gaps, or seams where moisture, dirt, or bacteria can accumulate.",
  },
];

export default function CoveBasePage() {
  return (
    <main>
      <PageHero
        title="Epoxy Cove Base"
        subtitle="A seamless resinous transition from floor to wall — eliminating joints, preventing moisture intrusion, and creating a sanitary, professional finish."
        backgroundImage="/images/gallery/cove-base-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Epoxy Cove Base" },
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

      {/* Why Cove Base */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Cove Base
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Complete Your Floor System
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Cove base is an integral part of a complete resinous flooring
                  system, designed to create a seamless transition between the
                  floor and the wall. Unlike traditional rubber or vinyl base
                  that is glued to the wall, epoxy cove base is formed directly
                  from the resinous material itself and extended vertically up
                  the wall, typically 4 to 6 inches or more depending on project
                  requirements. This creates a continuous, monolithic surface
                  with no joints, gaps, or seams where moisture, dirt, or
                  bacteria can accumulate.
                </p>
                <p>
                  Cove base is most commonly used in environments where hygiene,
                  cleanability, and durability are critical. Typical applications
                  include commercial kitchens, healthcare facilities,
                  laboratories, restrooms, locker rooms, food processing areas,
                  breweries, and industrial plants. Because the system eliminates
                  the sharp 90-degree angle between the floor and wall, it
                  prevents debris buildup and allows for easier cleaning and
                  wash-down procedures.
                </p>
                <p>
                  From a performance standpoint, epoxy cove base adds both
                  protection and longevity to the building envelope. It seals the
                  vulnerable joint where the floor meets the wall, preventing
                  water intrusion and protecting drywall or masonry from damage.
                  In wet environments, this barrier helps resist moisture
                  penetration that could otherwise lead to mold growth,
                  deterioration, or coating failure.
                </p>
                <p>
                  Beyond functionality, cove base enhances the overall
                  professionalism and finished appearance of a space. It gives
                  the flooring system a clean, integrated look rather than
                  appearing as an afterthought. When installed as part of a
                  complete epoxy system over properly prepared concrete, cove
                  base contributes to a seamless, durable, and sanitary
                  environment designed for long-term performance.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/cove-base-1.jpg"
                alt="Epoxy cove base installation"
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
              Cove Base Features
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
        description="Contact us today for a free consultation and estimate on adding cove base to your epoxy flooring project."
      />
    </main>
  );
}
