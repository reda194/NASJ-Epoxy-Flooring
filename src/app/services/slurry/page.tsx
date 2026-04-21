import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Layers,
  Wrench,
  ShieldCheck,
  Footprints,
  DollarSign,
  Paintbrush,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Slurry Coat Epoxy Flooring New England | Epoxy Designs, LLC",
  description:
    "Aggregate reinforced coating systems for commercial kitchens, labs & industrial facilities. Slurry coat flooring built for durability. Get your free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/slurry",
  },
};

const benefits = [
  {
    icon: Layers,
    title: "High-Build System",
    description:
      "High-build, aggregate-reinforced system for superior structural strength and thickness.",
  },
  {
    icon: Wrench,
    title: "Surface Correction",
    description:
      "Corrects minor surface irregularities for a smoother, more uniform finish.",
  },
  {
    icon: ShieldCheck,
    title: "Compressive Strength",
    description:
      "Increased compressive and wear strength compared to standard coatings.",
  },
  {
    icon: Footprints,
    title: "Enhanced Traction",
    description:
      "Enhanced slip resistance and traction for safety in demanding environments.",
  },
  {
    icon: DollarSign,
    title: "Cost Effective",
    description:
      "More economical than full mortar systems while delivering superior performance.",
  },
  {
    icon: Paintbrush,
    title: "Professional Finish",
    description:
      "Seamless, uniform, professional finish with excellent chemical resistance.",
  },
];

const features = [
  {
    title: "Aggregate-Reinforced Build",
    description:
      "Epoxy resin blended with graded sand or aggregate for a thicker, trowel-applied system with superior structural strength.",
  },
  {
    title: "Surface Correction",
    description:
      "Levels out minor pits and imperfections in the slab while building a smoother, more uniform finished surface.",
  },
  {
    title: "Impact & Abrasion Resistant",
    description:
      "Engineered to handle rolling loads, heavy traffic, and daily wear in demanding commercial and industrial spaces.",
  },
];

const relatedServices = [
  {
    title: "Sand Broadcast",
    description:
      "A high-build, industrial-strength coating system with silica sand aggregate for maximum durability and traction.",
    imageSrc: "/images/gallery/sand-broadcast-1.jpg",
    href: "/services/sand",
  },
  {
    title: "Urethane Cement",
    description:
      "Heavy-duty cementitious urethane hybrid engineered for extreme thermal, chemical, and physical demands.",
    imageSrc: "/images/gallery/urethane-cement.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "Quartz Epoxy",
    description:
      "Decorative quartz aggregate broadcast for a colorful, slip-resistant surface with excellent durability.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
];

const faqItems = [
  {
    question: "What is a slurry coat flooring system?",
    answer:
      "A slurry coat flooring system is a high-build epoxy or resinous coating mixed with graded aggregate to create a thick, trowel-applied surface. It provides superior impact resistance, chemical protection, and durability compared to standard roller-applied coatings.",
  },
  {
    question: "Where is slurry coat epoxy used?",
    answer:
      "Slurry epoxy systems are commonly used in warehouses, manufacturing spaces, mechanical rooms, commercial kitchens, locker rooms, and automotive facilities — anywhere floors must withstand moderate to heavy traffic and need enhanced traction.",
  },
  {
    question: "How does slurry coat compare to mortar systems?",
    answer:
      "Slurry systems offer a strong middle-ground between neat coatings and heavy-duty epoxy mortar systems. They deliver greater strength and slip resistance than standard coatings while remaining more economical than full-depth mortar systems.",
  },
  {
    question: "What thickness does a slurry system provide?",
    answer:
      "Slurry coat systems build more thickness than standard roller-applied coatings due to the aggregate content. The exact thickness depends on the application method and aggregate blend, but they typically provide significantly more build than neat epoxy alone.",
  },
];

export default function SlurryPage() {
  return (
    <main>
      <PageHero
        title="Slurry Coat"
        subtitle="A high-build, aggregate-reinforced coating system that delivers enhanced durability, thickness, and slip resistance for demanding environments."
        backgroundImage="/images/gallery/slurry-produce.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Flooring Systems", href: "/services" },
          { label: "Slurry Coat" },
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

      {/* Why Slurry Coat */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why Slurry Coat
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Strength, Thickness & Performance
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  A slurry epoxy system is a high-build, aggregate-reinforced
                  coating designed to provide enhanced durability, thickness, and
                  slip resistance compared to standard neat epoxy applications.
                  This system is created by blending epoxy resin with graded sand
                  or aggregate to form a thicker, trowel- or squeegee-applied
                  mixture that is spread across the concrete surface. The result
                  is a more robust and impact-resistant flooring system that
                  bridges minor imperfections in the slab while creating a
                  uniform, seamless finish.
                </p>
                <p>
                  Slurry epoxy systems are commonly used in commercial and light
                  industrial environments where floors must withstand moderate to
                  heavy traffic. Typical applications include warehouses,
                  manufacturing spaces, mechanical rooms, commercial kitchens,
                  locker rooms, and automotive facilities. Because the aggregate
                  build increases overall system thickness, slurry floors offer
                  improved resistance to abrasion, rolling loads, and impact
                  compared to thinner coating systems.
                </p>
                <p>
                  One of the primary advantages of a slurry system is its ability
                  to correct minor surface irregularities while building
                  structural strength. The aggregate-filled epoxy helps level out
                  small pits and imperfections, creating a smoother final surface.
                  It also increases compressive strength and wear resistance,
                  making it a strong middle-ground solution between neat coatings
                  and heavy-duty epoxy mortar systems.
                </p>
                <p>
                  Ultimately, a slurry epoxy system offers a balance of
                  durability, functionality, and cost efficiency. It delivers
                  greater strength and slip resistance than standard coatings
                  while remaining more economical than full-depth mortar systems.
                  When combined with proper surface preparation, moisture testing,
                  and, if needed, vapor mitigation, a slurry system provides a
                  resilient and long-lasting flooring solution built to perform in
                  demanding commercial and industrial environments.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/gallery/slurry-produce.jpg"
                alt="Slurry epoxy produce facility"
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
              Slurry Coat Features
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
        description="Contact us today for a free consultation and estimate on your slurry coat floor project."
      />
    </main>
  );
}
