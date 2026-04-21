import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Move,
  ShieldCheck,
  Layers,
  Paintbrush,
  Grid3x3,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Wood Floor Coating - Hardwood Epoxy Systems | Epoxy Designs, LLC",
  description:
    "Hardwood epoxy coating systems that flex with wood substrates. Durable wood floor coating for gyms, decks & more. Get a free quote from Epoxy Designs!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/wood-coatings",
  },
};

const benefits = [
  {
    icon: Move,
    title: "Engineered Flexibility",
    description:
      "Engineered flexibility for wood substrate movement — accommodates natural expansion and contraction.",
  },
  {
    icon: ShieldCheck,
    title: "Enhanced Elongation",
    description:
      "Enhanced elongation prevents cracking and separation from the moving substrate.",
  },
  {
    icon: Layers,
    title: "Vibration Absorption",
    description:
      "Absorbs vibration and deflection from the substrate without compromising the coating.",
  },
  {
    icon: Paintbrush,
    title: "Seamable Finish",
    description:
      "Seamless, durable, professional resinous finish with the look of a premium floor.",
  },
  {
    icon: Grid3x3,
    title: "Fiberglass Mesh",
    description:
      "Fiberglass mesh reinforcement options available for added tensile strength and stability.",
  },
  {
    icon: Wrench,
    title: "Proper System Selection",
    description:
      "Proper system selection for long-term performance over wood substrates.",
  },
];

const features = [
  {
    title: "Flexible Elongation",
    description:
      "Formulated with enhanced elongation properties, allowing the coating to move with the wood substrate without cracking or delaminating.",
  },
  {
    title: "Movement Tolerance",
    description:
      "Absorbs minor substrate movement, vibration, and deflection — critical for wood floors that expand and contract with temperature and humidity.",
  },
  {
    title: "Seamless, Durable Finish",
    description:
      "Provides a seamless, protective resinous finish over wood with the aesthetic and protective benefits of professional epoxy systems.",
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
    title: "Metallic Epoxy",
    description:
      "Stunning 3D metallic floor coating with custom swirl effects and a high-gloss, mirror-like finish.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
  {
    title: "Flake Epoxy",
    description:
      "Decorative color flake broadcast into epoxy for a customized, slip-resistant surface with excellent durability.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
];

const faqItems = [
  {
    question: "Can epoxy be applied to wood floors?",
    answer:
      "Yes, epoxy can be applied to wood floors when using specialized flexible formulations designed for wood substrates. These coatings accommodate the natural expansion and contraction of wood due to temperature and humidity changes, preventing cracking and delamination.",
  },
  {
    question: "Why can't standard epoxy be used on wood?",
    answer:
      "Standard rigid epoxy systems are not designed to accommodate the natural movement of wood substrates. Wood expands and contracts with changes in temperature and humidity, and rigid coatings may crack or delaminate over time. Flexible wood epoxy systems are formulated with enhanced elongation properties to move with the substrate.",
  },
  {
    question: "Where are wood epoxy coatings used?",
    answer:
      "Wood epoxy systems are commonly used in residential and light commercial environments such as interior wood subfloors, loft spaces, elevated decks (when properly specified), and architectural design projects. They are also used in gyms and sports facilities.",
  },
  {
    question: "What is elongation and why does it matter for wood?",
    answer:
      "Elongation refers to a material's ability to stretch before breaking, expressed as a percentage. For wood floors, higher elongation is essential because even small shifts in the substrate can stress rigid coatings. A system with proper elongation helps prevent surface fractures, separation at seams, and premature failure.",
  },
];

export default function WoodCoatingsPage() {
  return (
    <main>
      <PageHero
        title="Wood Coatings"
        subtitle="Specialty flexible epoxy systems engineered for wood substrates — designed to accommodate natural expansion and contraction while delivering a seamless, durable finish."
        backgroundImage="/images/gallery/wood-coatings.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Flooring Systems", href: "/services" },
          { label: "Wood Coatings" },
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

      {/* Why Wood Coatings */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Wood Coatings
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Flexibility Meets Durability
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Specialty wood epoxy floor systems are engineered resinous
                  coatings designed specifically for application over wood
                  substrates, where flexibility and movement tolerance are
                  critical. Unlike concrete, wood naturally expands and contracts
                  with changes in temperature and humidity. Standard rigid epoxy
                  systems are not designed to accommodate this movement and may
                  crack or delaminate over time. Flexible wood epoxy systems are
                  formulated with enhanced elongation properties, allowing the
                  coating to move with the substrate while maintaining adhesion
                  and structural integrity.
                </p>
                <p>
                  Elongation refers to a material&apos;s ability to stretch
                  before breaking, typically expressed as a percentage. While
                  traditional epoxy systems may have relatively low elongation
                  values, specialty flexible systems are designed with
                  significantly higher elongation capabilities. This increased
                  flexibility allows the coating to absorb minor substrate
                  movement, vibration, and deflection without cracking. For wood
                  floors, this performance characteristic is essential because
                  even small shifts in the substrate can stress rigid coatings.
                </p>
                <p>
                  Specialty wood epoxy systems are commonly used in residential
                  and light commercial environments such as interior wood
                  subfloors, loft spaces, elevated decks (when properly
                  specified), and architectural design projects. These systems may
                  include flexible primers, crack-bridging membranes, and
                  elastomeric intermediate coats to enhance movement tolerance.
                  In some applications, fiberglass mesh reinforcement can also be
                  incorporated to improve tensile strength and stability across
                  joints or seams.
                </p>
                <p>
                  Ultimately, installing epoxy over wood requires a system
                  engineered for flexibility rather than standard rigid
                  formulations. Proper surface preparation, moisture evaluation,
                  and system selection are critical to long-term performance.
                  When designed and installed correctly, a flexible wood epoxy
                  system provides a seamless, durable finish that accommodates
                  natural substrate movement while delivering the protective and
                  aesthetic benefits of resinous flooring.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/wood-coatings.png"
                alt="Wood floor coating application"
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
              Wood Coating Features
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
        description="Contact us today for a free consultation and estimate on your wood coating project."
      />
    </main>
  );
}
