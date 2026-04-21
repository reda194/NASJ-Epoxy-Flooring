import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  CheckCircle,
  Palette,
  ShieldCheck,
  Eye,
  Droplets,
  Layers,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Flake Epoxy Flooring New England | Epoxy Designs, LLC",
  description:
    "Chip epoxy garage floor & commercial flake epoxy flooring with custom color blends. Slip-resistant & durable. Get a free estimate from Epoxy Designs!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/flake",
  },
};

const benefits = [
  {
    icon: Palette,
    title: "Textured, Multi-Toned Finish",
    description:
      "Decorative vinyl flakes create a visually dynamic surface with depth and dimension.",
  },
  {
    icon: ShieldCheck,
    title: "Improved Slip Resistance",
    description:
      "Built-in texture provides improved traction and safety in wet or high-traffic areas.",
  },
  {
    icon: Eye,
    title: "Conceals Imperfections",
    description:
      "Hides minor concrete imperfections and conceals dirt and debris between cleanings.",
  },
  {
    icon: Droplets,
    title: "Resists Moisture & Chemicals",
    description:
      "Resists moisture, chemicals, and abrasion for long-lasting performance.",
  },
  {
    icon: Layers,
    title: "Full or Partial Broadcast",
    description:
      "Available in full or partial broadcast options to achieve your desired look.",
  },
  {
    icon: CheckCircle,
    title: "Easy to Clean",
    description:
      "Seamless clear topcoat locks everything together for an easy-to-clean surface.",
  },
];

const features = [
  {
    title: "Decorative Vinyl Flakes",
    description:
      "Multi-toned color flakes broadcast into epoxy for a textured, visually dynamic surface with depth and dimension.",
  },
  {
    title: "Slip-Resistant Texture",
    description:
      "Built-in texture from the flake broadcast provides improved traction and safety in wet or high-traffic areas.",
  },
  {
    title: "Custom Color Blends",
    description:
      "Wide range of flake colors and blend options — from neutral tones to bold custom combinations for any space.",
  },
];

const relatedServices = [
  {
    title: "Metallic Epoxy",
    description:
      "A premium reflective system using metallic pigments to create stunning, one-of-a-kind swirling patterns and depth effects.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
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
    question: "How long does flake epoxy flooring last?",
    answer:
      "Flake epoxy flooring typically lasts 15 to 20 years or more with proper installation and maintenance. The vinyl flake broadcast adds an extra layer of thickness and durability, making it one of the longest-lasting decorative flooring options available.",
  },
  {
    question: "What is flake epoxy flooring?",
    answer:
      "Flake epoxy flooring, also known as chip systems, is a decorative resinous coating that incorporates vinyl color flakes broadcast into a base coat of epoxy. Once applied, the flakes are sealed with one or more clear topcoats to create a textured, multi-toned surface.",
  },
  {
    question: "Where is flake epoxy commonly used?",
    answer:
      "Flake epoxy is commonly used in residential garages, basements, mudrooms, and workshops, as well as in commercial environments such as locker rooms, automotive service areas, light industrial facilities, and retail spaces.",
  },
  {
    question: "Is flake epoxy flooring slip-resistant?",
    answer:
      "Yes, flake epoxy provides improved slip resistance compared to smooth coatings, especially when paired with a durable polyaspartic or polyurethane topcoat. The textured surface from the vinyl flakes adds traction.",
  },
];

export default function FlakePage() {
  return (
    <main>
      <PageHero
        title="Flake Epoxy"
        subtitle="A durable, decorative coating system with vinyl color flakes for a textured, multi-toned finish that looks great and performs even better."
        backgroundImage="/images/gallery/flake-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Flake Epoxy" },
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

      {/* Why Flake Epoxy */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Flake Epoxy
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Style, Texture & Durability Combined
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Flake epoxy flooring, also known as chip systems, is a durable
                  and decorative resinous coating that incorporates vinyl color
                  flakes broadcast into a base coat of epoxy. Once applied, the
                  flakes are sealed with one or more clear topcoats to create a
                  textured, multi-toned surface that is both visually appealing
                  and highly functional. The flake system adds dimension and
                  slight texture to the floor while also helping to conceal
                  minor imperfections in the concrete.
                </p>
                <p>
                  Flake systems are commonly used in residential garages,
                  basements, mudrooms, and workshops, as well as in commercial
                  environments such as locker rooms, automotive service areas,
                  light industrial facilities, and retail back-of-house spaces.
                  The textured surface provides improved slip resistance
                  compared to smooth coatings, especially when paired with a
                  durable polyaspartic or polyurethane topcoat.
                </p>
                <p>
                  In addition to performance benefits, flake epoxy floors offer
                  significant design flexibility. Flakes are available in a wide
                  range of color blends, from neutral gray and tan tones to bold
                  custom combinations. Full broadcast systems create a dense,
                  uniform finish, while partial broadcasts provide a more subtle
                  decorative effect.
                </p>
                <p>
                  Ultimately, flake epoxy flooring strikes a balance between
                  aesthetics and durability. It delivers the toughness expected
                  from a resinous system while offering a polished, finished
                  appearance suitable for both residential and commercial spaces.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/flake-1.jpg"
                  alt="Flake epoxy garage with red walls"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/flake-2.jpg"
                  alt="Decorative vinyl flake epoxy floor coating in residential garage"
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
              Flake Epoxy Features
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
        description="Contact us today for a free consultation and estimate on your flake epoxy floor project."
      />
    </main>
  );
}
