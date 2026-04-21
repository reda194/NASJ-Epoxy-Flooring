import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Gem,
  ShieldCheck,
  Sun,
  Footprints,
  Droplets,
  Palette,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Quartz Epoxy Flooring New England | Epoxy Designs, LLC",
  description:
    "Broadcast quartz floor systems with superior slip resistance and stone-like aesthetics. Ideal for commercial & industrial spaces. Free estimates available!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/quartz",
  },
};

const benefits = [
  {
    icon: Layers,
    title: "Double-Broadcast System",
    description:
      "Extremely durable double-broadcast system engineered for maximum strength and longevity.",
  },
  {
    icon: ShieldCheck,
    title: "Superior Slip Resistance",
    description:
      "Natural texture from quartz broadcast provides excellent traction, even in wet or high-traffic environments.",
  },
  {
    icon: Sun,
    title: "UV Stable Colors",
    description:
      "UV stable colors that won't fade over time, maintaining their appearance for years.",
  },
  {
    icon: Footprints,
    title: "High-Traffic Ready",
    description:
      "Ideal for high-traffic commercial environments that demand both durability and appearance.",
  },
  {
    icon: Droplets,
    title: "Seamless & Non-Porous",
    description:
      "Seamless, non-porous, easy-to-clean surface that resists stains, chemicals, and moisture.",
  },
  {
    icon: Palette,
    title: "Custom Color Blends",
    description:
      "Wide range of color blends available to match your design and functional requirements.",
  },
];

const features = [
  {
    title: "Colored Quartz Aggregate",
    description:
      "Decorative quartz granules broadcast into epoxy for a dense, textured, and visually striking surface.",
  },
  {
    title: "Superior Slip Resistance",
    description:
      "Natural texture from quartz broadcast provides excellent traction, even in wet or high-traffic environments.",
  },
  {
    title: "Heavy-Duty Performance",
    description:
      "Engineered for the most demanding environments — chemical resistant, impact resistant, and built for heavy traffic.",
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
    title: "Sand Broadcast",
    description:
      "A high-build, industrial-strength system with silica sand aggregate for maximum durability, traction, and performance.",
    imageSrc: "/images/gallery/sand-broadcast-1.jpg",
    href: "/services/sand",
  },
  {
    title: "Metallic Epoxy",
    description:
      "A premium reflective system using metallic pigments to create stunning, one-of-a-kind swirling patterns and depth effects.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
];

const faqItems = [
  {
    question: "What is quartz epoxy flooring?",
    answer:
      "Quartz epoxy flooring is a decorative, high-performance system that combines colored quartz granules with epoxy resin to create a dense, textured surface. It offers a natural stone-like appearance with excellent durability, chemical resistance, and slip resistance.",
  },
  {
    question: "Where is quartz epoxy flooring used?",
    answer:
      "Quartz epoxy is commonly used in commercial and industrial environments including locker rooms, food processing facilities, manufacturing plants, healthcare facilities, and any area requiring superior slip resistance and durability.",
  },
  {
    question: "How durable is quartz epoxy flooring?",
    answer:
      "Quartz epoxy is one of the most durable flooring systems available. The double-broadcast quartz aggregate creates a dense, thick system that withstands heavy traffic, chemical exposure, and impact while maintaining its appearance.",
  },
  {
    question: "Is quartz epoxy flooring slip-resistant?",
    answer:
      "Yes, quartz epoxy provides excellent slip resistance due to the natural texture of the broadcast quartz aggregate. It maintains traction even in wet conditions, making it ideal for safety-critical environments.",
  },
];

import { Layers } from "lucide-react";

export default function QuartzPage() {
  return (
    <main>
      <PageHero
        title="Quartz Epoxy"
        subtitle="A high-build, double-broadcast system with decorative colored quartz aggregate — built for maximum durability and slip resistance."
        backgroundImage="/images/gallery/quartz-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Quartz Epoxy" },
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

      {/* Why Quartz Epoxy */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Quartz Epoxy
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Maximum Durability & Traction
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Quartz epoxy flooring is a high-build, double-broadcast system
                  that incorporates colored quartz aggregate into a resinous
                  coating. The quartz granules are broadcast into the epoxy base
                  coat and sealed with additional resin layers, creating an
                  extremely durable, textured surface with natural stone-like
                  aesthetics.
                </p>
                <p>
                  These systems are commonly used in commercial and industrial
                  environments where both durability and slip resistance are
                  critical. Typical applications include locker rooms, food
                  processing facilities, manufacturing plants, healthcare
                  facilities, and any area that demands a robust, easy-to-clean
                  surface.
                </p>
                <p>
                  The quartz broadcast provides excellent traction even in wet
                  conditions, while the seamless, non-porous surface resists
                  stains, chemicals, and moisture. UV-stable colors ensure the
                  floor maintains its appearance over time.
                </p>
                <p>
                  Ultimately, quartz epoxy flooring offers the ideal combination
                  of durability, safety, and aesthetics for demanding commercial
                  and industrial environments.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/quartz-1.jpg"
                  alt="Quartz epoxy flooring with colored aggregate broadcast for slip resistance"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/quartz-2.jpg"
                  alt="Completed quartz epoxy floor installation in commercial facility"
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
              Quartz Epoxy Features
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
        description="Contact us today for a free consultation and estimate on your quartz epoxy floor project."
      />
    </main>
  );
}
