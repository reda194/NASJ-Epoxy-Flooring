import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Sparkles,
  Sun,
  ShieldCheck,
  Droplets,
  Clock,
  Footprints,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Metallic Epoxy Flooring New England | Epoxy Designs, LLC",
  description:
    "Stunning 3D metallic floor coating with custom swirl effects. High-gloss, durable metallic epoxy flooring for homes & businesses. Get a free quote!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/metallic",
  },
};

const benefits = [
  {
    icon: Sparkles,
    title: "One-of-a-Kind 3D Appearance",
    description:
      "Dynamic, marbled effects with specialized metallic pigments that shift and flow for a unique appearance.",
  },
  {
    icon: Sun,
    title: "High-Gloss Finish",
    description:
      "Mirror-like finish that enhances lighting, adds depth, and gives spaces a sleek, contemporary feel.",
  },
  {
    icon: Sparkles,
    title: "Wide Color Range",
    description:
      "From subtle grays and silvers to bold blues, bronzes, and charcoals — customizable to complement any design.",
  },
  {
    icon: Droplets,
    title: "Seamless & Stain-Resistant",
    description:
      "Seamless, non-porous surface that resists staining, moisture intrusion, abrasions, and general wear.",
  },
  {
    icon: Clock,
    title: "Long-Lasting Performance",
    description:
      "When properly installed with surface preparation, metallic epoxy provides long-lasting, vibrant performance.",
  },
  {
    icon: Footprints,
    title: "Optional Slip Resistance",
    description:
      "Slip-resistant additives can be incorporated without compromising the overall design aesthetic.",
  },
];

const features = [
  {
    title: "Unique Metallic Finish",
    description:
      "Dynamic, marbled effects with specialized metallic pigments that shift and flow for a one-of-a-kind appearance.",
  },
  {
    title: "High-Gloss Reflective Surface",
    description:
      "Mirror-like finish that enhances lighting, adds depth, and gives spaces a sleek, contemporary feel.",
  },
  {
    title: "Durable & Seamless",
    description:
      "Industrial-strength resinous system that resists staining, moisture, abrasions, and everyday wear.",
  },
];

const relatedServices = [
  {
    title: "Flake Epoxy",
    description:
      "A decorative vinyl chip system that combines multi-color flake blends with durable epoxy for a textured, slip-resistant finish.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Neat Epoxy",
    description:
      "A solid-color, high-performance coating system offering a clean, professional finish with excellent chemical and abrasion resistance.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "Quartz Epoxy",
    description:
      "A broadcast quartz aggregate system delivering a durable, slip-resistant surface with natural stone-like aesthetics.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
];

const faqItems = [
  {
    question: "How long does metallic epoxy flooring last?",
    answer:
      "Metallic epoxy flooring can last 20 years or more when professionally installed with proper surface preparation. Its high-build, seamless finish resists wear, chemicals, and UV exposure, making it an extremely durable decorative option.",
  },
  {
    question: "What is metallic epoxy flooring?",
    answer:
      "Metallic epoxy flooring is a decorative coating system that incorporates specialized metallic pigments blended into epoxy resin, producing dynamic, marbled, or lava-like effects. As the material self-levels, the pigments shift and flow naturally, creating a three-dimensional appearance.",
  },
  {
    question: "Where is metallic epoxy commonly used?",
    answer:
      "Metallic epoxy is commonly used in garages, basements, retail spaces, showrooms, offices, salons, restaurants, and modern living areas where aesthetics are just as important as performance.",
  },
  {
    question: "Is metallic epoxy flooring durable?",
    answer:
      "Yes. Beyond its stunning appearance, metallic epoxy delivers the durability and protection expected from a professional-grade resinous system. It forms a seamless, non-porous surface that resists staining, moisture intrusion, abrasions, and general wear.",
  },
];

export default function MetallicPage() {
  return (
    <main>
      <PageHero
        title="Metallic Epoxy"
        subtitle="A high-end, decorative coating system that creates depth, movement, and a stunning one-of-a-kind visual finish."
        backgroundImage="/images/gallery/metallic-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Metallic Epoxy" },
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

      {/* Why Metallic Epoxy */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Metallic Epoxy
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Artistry Meets Industrial Strength
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Metallic epoxy flooring is a high-end, decorative coating
                  system designed to create depth, movement, and a
                  one-of-a-kind visual finish. Unlike solid-color neat epoxy or
                  flake epoxy systems, metallic epoxy incorporates specialized
                  metallic pigments that are blended into the epoxy resin,
                  producing dynamic, marbled, or lava-like effects. As the
                  material self-levels, the pigments shift and flow naturally,
                  creating a three-dimensional appearance with rich color
                  variation and reflective depth. No two metallic floors are ever
                  exactly the same, making each installation completely unique.
                </p>
                <p>
                  Metallic epoxy floors are most commonly used in residential and
                  commercial environments where aesthetics are just as important
                  as performance. Typical applications include garages,
                  basements, retail spaces, showrooms, offices, salons,
                  restaurants, and modern living areas. The high-gloss finish
                  enhances lighting and gives spaces a sleek, contemporary feel.
                </p>
                <p>
                  Beyond appearance, metallic epoxy still delivers the durability
                  and protection expected from a professional-grade resinous
                  system. It forms a seamless, non-porous surface that resists
                  staining, moisture intrusion, abrasions, and general wear.
                  Optional slip-resistant additives can also be incorporated
                  without compromising the overall design.
                </p>
                <p>
                  Ultimately, metallic epoxy flooring combines artistry with
                  industrial-strength performance. It transforms ordinary
                  concrete into a statement surface that elevates the entire
                  space — balancing durability, functionality, and striking
                  visual impact.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/metallic-1.jpg"
                alt="Metallic epoxy floor with reflective 3D swirl finish by Epoxy Designs"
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
              Metallic Epoxy Features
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
        description="Contact us today for a free consultation and estimate on your metallic epoxy floor project."
      />
    </main>
  );
}
