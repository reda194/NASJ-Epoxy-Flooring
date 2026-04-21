import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Thermometer,
  FlaskConical,
  Truck,
  ShieldCheck,
  Factory,
  HeartPulse,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Urethane Cement Flooring - Chemical Resistant | Epoxy Designs, LLC",
  description:
    "Chemical resistant flooring for kitchens & food processing. Urethane cement flooring handles thermal shock & heavy traffic. Get a free quote today!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/urethane-cement",
  },
};

const benefits = [
  {
    icon: Thermometer,
    title: "Thermal Shock Resistance",
    description:
      "Extreme thermal shock resistance — handles rapid temperature swings without cracking.",
  },
  {
    icon: FlaskConical,
    title: "Chemical Resistant",
    description:
      "Withstands acids, caustics, and harsh chemicals found in industrial and food production settings.",
  },
  {
    icon: Truck,
    title: "Heavy Duty",
    description:
      "Handles heavy equipment, rolling loads, and constant foot traffic without excessive wear.",
  },
  {
    icon: HeartPulse,
    title: "Hygienic Surface",
    description:
      "Seamless, hygienic, bacteria-resistant surface that supports strict sanitation standards.",
  },
  {
    icon: Factory,
    title: "Industrial Performance",
    description:
      "Ideal for food processing and industrial facilities with demanding operating conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Investment",
    description:
      "Long-term investment for the toughest environments — built to last for years.",
  },
];

const features = [
  {
    title: "Thermal Shock Resistance",
    description:
      "Withstands rapid temperature swings — from hot wash-downs to freezer environments — without cracking or delaminating.",
  },
  {
    title: "Chemical & Acid Resistant",
    description:
      "Highly resistant to acids, caustics, oils, and aggressive cleaning agents found in industrial and food production settings.",
  },
  {
    title: "Hygienic & Seamless",
    description:
      "Dense, non-porous surface with no joints or cracks — preventing bacteria buildup and supporting strict sanitation standards.",
  },
];

const relatedServices = [
  {
    title: "ESD Epoxy",
    description:
      "Electrostatic dissipative coating system engineered to safely control and discharge static electricity in sensitive environments.",
    imageSrc: "/images/gallery/esd-industrial.jpg",
    href: "/services/esd",
  },
  {
    title: "Slurry Coat",
    description:
      "A high-build, aggregate-reinforced coating system that delivers enhanced durability and slip resistance.",
    imageSrc: "/images/gallery/slurry-produce.jpg",
    href: "/services/slurry",
  },
  {
    title: "Epoxy Cove Base",
    description:
      "Seamless resinous transition from floor to wall — eliminating joints for a sanitary, professional finish.",
    imageSrc: "/images/gallery/cove-base-1.jpg",
    href: "/services/cove-base",
  },
];

const faqItems = [
  {
    question: "What is urethane cement flooring?",
    answer:
      "Urethane cement flooring is a heavy-duty resinous system that combines urethane resin with Portland cement to create an extremely tough, chemical-resistant surface. It is specifically engineered to handle thermal shock, aggressive chemicals, and heavy mechanical loads in demanding environments.",
  },
  {
    question: "Where is urethane cement flooring used?",
    answer:
      "Urethane cement is commonly used in food processing plants, breweries, dairies, commercial kitchens, and industrial manufacturing facilities — anywhere that experiences hot wash-downs, steam cleaning, chemical exposure, or heavy equipment traffic.",
  },
  {
    question: "How does urethane cement differ from epoxy?",
    answer:
      "Unlike traditional epoxy coatings, urethane cement is a cementitious urethane hybrid that bonds exceptionally well to concrete and can withstand rapid temperature fluctuations without cracking. Standard epoxy may fail under repeated thermal expansion and contraction, while urethane cement maintains bond integrity.",
  },
  {
    question: "Is urethane cement flooring hygienic?",
    answer:
      "Yes. Urethane cement creates a seamless, dense, non-porous surface with no joints or cracks where bacteria or contaminants can collect. This makes it ideal for food processing and healthcare environments with strict sanitation requirements.",
  },
];

export default function UrethaneCementPage() {
  return (
    <main>
      <PageHero
        title="Urethane Cement"
        subtitle="A heavy-duty cementitious urethane hybrid system engineered for extreme thermal, chemical, and physical demands."
        backgroundImage="/images/gallery/urethane-cement.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Flooring Systems", href: "/services" },
          { label: "Urethane Cement" },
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

      {/* Why Urethane Cement */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Urethane Cement
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Engineered for Extreme Environments
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Urethane cement flooring is a heavy-duty, high-performance
                  resinous system engineered for extreme environments where
                  durability, thermal resistance, and chemical protection are
                  critical. Unlike traditional epoxy coatings, urethane cement is
                  a cementitious urethane hybrid that bonds exceptionally well to
                  properly prepared concrete and can withstand significant
                  physical and environmental stress. It is typically installed as
                  a thick, troweled or slurry-applied system and finished with a
                  compatible topcoat, creating a seamless, dense surface built
                  for demanding conditions.
                </p>
                <p>
                  One of the primary advantages of urethane cement is its
                  resistance to thermal shock. It can tolerate rapid temperature
                  fluctuations without cracking or delaminating, making it ideal
                  for facilities that experience hot wash-downs, steam cleaning,
                  freezers, or commercial cooking environments. Where standard
                  epoxy may fail under repeated expansion and contraction,
                  urethane cement maintains bond integrity and structural
                  stability.
                </p>
                <p>
                  In addition to thermal performance, urethane cement offers
                  exceptional chemical and impact resistance. It is highly
                  resistant to acids, caustics, oils, and aggressive cleaning
                  agents commonly found in industrial and food production
                  settings. Its dense, non-porous surface prevents moisture
                  intrusion and helps protect the underlying concrete from
                  degradation. Because of its thickness and aggregate
                  reinforcement, urethane cement systems can withstand heavy
                  equipment, rolling loads, and constant foot traffic without
                  excessive wear.
                </p>
                <p>
                  Ultimately, urethane cement is a long-term investment for
                  facilities that demand strength, sanitation, and reliability.
                  Its seamless design supports hygienic environments by
                  eliminating joints and cracks where bacteria or contaminants
                  can collect. When installed over properly prepared concrete
                  with the appropriate surface profile and moisture evaluation,
                  urethane cement flooring delivers unmatched durability and
                  performance in some of the toughest operating conditions.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/urethane-cement.jpg"
                alt="Urethane cement flooring installation"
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
              Urethane Cement Features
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
        description="Contact us today for a free consultation and estimate on your urethane cement flooring project."
      />
    </main>
  );
}
