import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  ShieldCheck,
  Droplets,
  Eye,
  Wrench,
  Clock,
  DollarSign,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sealed Concrete Flooring New England | Epoxy Designs, LLC",
  description:
    "Concrete sealer coating that protects against dusting, staining & moisture. Professional sealed concrete flooring in New England. Get a free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/concrete-coatings",
  },
};

const benefits = [
  {
    icon: ShieldCheck,
    title: "Reduces Dusting",
    description:
      "Reduces concrete dusting and powder residue for a cleaner environment.",
  },
  {
    icon: Droplets,
    title: "Stain Protection",
    description:
      "Protects against oil, water, and staining to keep your floor looking clean.",
  },
  {
    icon: Eye,
    title: "Preserves Natural Look",
    description:
      "Preserves the natural concrete aesthetic without dramatically altering its appearance.",
  },
  {
    icon: Wrench,
    title: "Low Maintenance",
    description:
      "Low maintenance and easy to clean — simplifies routine floor care.",
  },
  {
    icon: Clock,
    title: "Extends Lifespan",
    description:
      "Extends the lifespan of the concrete slab with protective sealing.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective",
    description:
      "Cost-effective protection without the cost of a heavy-build coating system.",
  },
];

const features = [
  {
    title: "Dust & Stain Protection",
    description:
      "Reduces concrete dusting, protects against oil and water staining, and makes routine cleaning significantly easier.",
  },
  {
    title: "Natural Aesthetic Preserved",
    description:
      "Enhances and protects the raw concrete look without dramatically altering its appearance — perfect for modern, industrial design.",
  },
  {
    title: "Cost-Effective Solution",
    description:
      "A budget-friendly protective option that extends the slab's lifespan without the cost of a full-build resinous coating system.",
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
    title: "Concrete Grinding",
    description:
      "Professional concrete grinding for optimal surface preparation. The foundation of every lasting epoxy floor.",
    imageSrc: "/images/concrete-grinding-hero.jpg",
    href: "/services/grinding",
  },
  {
    title: "Flake Epoxy",
    description:
      "A decorative vinyl chip system that combines multi-color flake blends with durable epoxy for a textured, slip-resistant finish.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
];

const faqItems = [
  {
    question: "What is a concrete sealer coating?",
    answer:
      "A concrete sealer coating is a protective layer applied to concrete surfaces to prevent dusting, staining, and moisture penetration. It penetrates the concrete pores or forms a film on the surface, enhancing durability and making the floor easier to clean and maintain.",
  },
  {
    question: "How long does sealed concrete last?",
    answer:
      "Sealed concrete typically lasts 5 to 10 years before reapplication may be needed, depending on traffic levels and environmental conditions. It significantly extends the lifespan of the concrete slab compared to unsealed concrete.",
  },
  {
    question: "Where is sealed concrete used?",
    answer:
      "Sealed concrete is commonly used in retail spaces, warehouses, showrooms, basements, mechanical rooms, and modern residential environments where a minimal, natural finish is desired.",
  },
  {
    question: "What is the difference between sealed concrete and epoxy?",
    answer:
      "Sealed concrete uses penetrating or thin film-forming sealers to protect the surface without building significant thickness. Epoxy coatings are thicker, high-build systems that create a new surface layer. Sealed concrete is more cost-effective, while epoxy provides greater durability and impact resistance.",
  },
];

export default function ConcreteCoatingsPage() {
  return (
    <main>
      <PageHero
        title="Sealed Concrete"
        subtitle="A protective sealing solution that enhances and preserves the natural appearance of concrete while improving durability, reducing dusting, and simplifying maintenance."
        backgroundImage="/images/gallery/sealed-concrete.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Sealed Concrete" },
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

      {/* Why Sealed Concrete */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Sealed Concrete
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Protect the Natural Look
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Sealed concrete is a protective flooring solution that enhances
                  and preserves the natural appearance of concrete while improving
                  its durability and performance. Unlike resinous coating systems
                  that build thickness on top of the slab, concrete sealing
                  typically involves penetrating sealers or thin film-forming
                  sealers that protect the surface without dramatically altering
                  its look.
                </p>
                <p>
                  Sealed concrete is commonly used in retail spaces, warehouses,
                  showrooms, basements, mechanical rooms, and modern residential
                  environments where a minimal, natural finish is desired. It is
                  especially popular in spaces that favor an architectural or
                  industrial design style.
                </p>
                <p>
                  One of the primary benefits of sealed concrete is improved
                  surface protection with relatively low maintenance. Sealing
                  reduces concrete dusting, protects against oil and water
                  staining, and makes routine cleaning easier. While it does not
                  provide the same thickness or impact resistance as epoxy or
                  urethane systems, it significantly extends the lifespan of the
                  slab.
                </p>
                <p>
                  Ultimately, sealed concrete is a cost-effective and
                  aesthetically clean solution for clients who want protection
                  without a heavy-build coating system. When applied over
                  properly prepared concrete, sealing enhances durability,
                  simplifies maintenance, and preserves the raw character of the
                  slab.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/sealed-concrete.jpg"
                alt="Sealed concrete flooring installation"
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
              Sealed Concrete Features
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
        description="Contact us today for a free consultation and estimate on your sealed concrete project."
      />
    </main>
  );
}
