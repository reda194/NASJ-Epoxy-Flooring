import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Paintbrush,
  ShieldCheck,
  Sun,
  CheckCircle,
  DollarSign,
  Footprints,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Solid Epoxy Flooring New England | Epoxy Designs, LLC",
  description:
    "Seamless epoxy coating in any solid color for garages, warehouses & commercial spaces. Chemical-resistant & easy to maintain. Request your free quote!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/neat",
  },
};

const benefits = [
  {
    icon: Paintbrush,
    title: "Smooth, Seamless Finish",
    description:
      "Professional-grade finish that is smooth, uniform, and easy to maintain.",
  },
  {
    icon: ShieldCheck,
    title: "Chemical & Abrasion Resistance",
    description:
      "Excellent chemical and abrasion resistance for demanding environments.",
  },
  {
    icon: Sun,
    title: "Improves Lighting",
    description:
      "Improves lighting through light reflectivity, brightening your space.",
  },
  {
    icon: CheckCircle,
    title: "Protects Concrete",
    description:
      "Protects concrete from staining, cracking, and surface wear.",
  },
  {
    icon: DollarSign,
    title: "Cost-Effective",
    description:
      "Cost-effective high-performance solution compared to other flooring options.",
  },
  {
    icon: Footprints,
    title: "Optional Slip Resistance",
    description:
      "Optional slip-resistant additives can be incorporated to enhance safety.",
  },
];

const features = [
  {
    title: "Solid-Color Coating",
    description:
      "Clean, uniform epoxy finish in a wide range of colors — no flakes, no metallic, just a smooth professional surface.",
  },
  {
    title: "Chemical & Abrasion Resistance",
    description:
      "Engineered to withstand oils, chemicals, heavy traffic, and daily wear in demanding environments.",
  },
  {
    title: "Easy Maintenance",
    description:
      "Seamless, non-porous surface that resists stains, reduces dusting, and simplifies cleaning routines.",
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
    title: "Metallic Epoxy",
    description:
      "A premium reflective system using metallic pigments to create stunning, one-of-a-kind swirling patterns and depth effects.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
  {
    title: "Slurry Coat",
    description:
      "An aggregate-reinforced coating system delivering enhanced durability, thickness, and slip resistance for demanding environments.",
    imageSrc: "/images/gallery/slurry-produce.jpg",
    href: "/services/slurry",
  },
];

const faqItems = [
  {
    question: "What is neat epoxy flooring?",
    answer:
      "Neat epoxy flooring, also called solid epoxy, is a smooth, single-color coating applied without any decorative aggregate like flakes or quartz. It delivers a clean, uniform, high-gloss finish that is easy to maintain and provides excellent chemical and abrasion resistance.",
  },
  {
    question: "Where is neat epoxy commonly used?",
    answer:
      "Neat epoxy is commonly used in warehouses, manufacturing facilities, mechanical rooms, storage areas, laboratories, commercial kitchens, utility spaces, and residential garages and basements.",
  },
  {
    question: "How long does neat epoxy flooring last?",
    answer:
      "Neat epoxy flooring can last 15 to 20 years or more with proper installation and maintenance. Its seamless, non-porous surface resists chemicals, oils, water, and heavy traffic for long-term performance.",
  },
  {
    question: "Is neat epoxy cheaper than decorative epoxy?",
    answer:
      "Yes, neat epoxy is generally more cost-effective than decorative systems like flake or metallic epoxy because it does not include decorative aggregates. It provides excellent value for spaces where function is the primary concern.",
  },
];

export default function NeatPage() {
  return (
    <main>
      <PageHero
        title="Neat Epoxy"
        subtitle="A clean, solid-color epoxy coating system built for durability, performance, and a seamless professional finish."
        backgroundImage="/images/gallery/neat-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Neat Epoxy" },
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

      {/* Why Neat Epoxy */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Neat Epoxy
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Simple, Strong & Built to Last
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  A &quot;neat&quot; epoxy floor refers to a solid-color epoxy coating
                  system applied without decorative flakes or metallic pigments.
                  It is a clean, uniform, and highly functional flooring solution
                  designed for durability and performance. Unlike broadcast or
                  decorative systems like flake epoxy or metallic epoxy, a neat
                  epoxy installation focuses on simplicity and strength, typically
                  consisting of a primer coat and one or more build coats to
                  achieve the desired thickness and protection level.
                </p>
                <p>
                  Neat epoxy floors are commonly used in commercial and
                  industrial settings where performance is the primary concern.
                  Typical applications include warehouses, manufacturing
                  facilities, mechanical rooms, storage areas, laboratories,
                  commercial kitchens, and utility spaces. Because the surface is
                  seamless and non-porous, it resists chemicals, oils, water
                  intrusion, and heavy foot or equipment traffic.
                </p>
                <p>
                  In addition to industrial environments, neat epoxy systems are
                  also popular in residential applications such as garages and
                  basements. Homeowners who prefer a clean, modern look without
                  decorative elements often choose solid-color epoxy for its
                  practicality and cost efficiency. It provides excellent
                  abrasion resistance, improves lighting through light
                  reflectivity, and protects concrete from staining, cracking,
                  and surface wear.
                </p>
                <p>
                  Ultimately, neat epoxy flooring is a straightforward,
                  high-performance solution that prioritizes longevity and
                  function. While it may not offer the decorative impact of flake
                  or metallic systems, it delivers exceptional value, protection,
                  and ease of maintenance.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/neat-1.jpg"
                  alt="Neat solid-color epoxy floor with high-gloss seamless finish"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/neat-floor.jpeg"
                  alt="Neat epoxy floor after abatement"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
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
              Neat Epoxy Features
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
        description="Contact us today for a free consultation and estimate on your neat epoxy floor project."
      />
    </main>
  );
}
