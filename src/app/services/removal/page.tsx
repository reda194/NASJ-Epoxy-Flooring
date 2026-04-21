import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Trash2,
  ShieldCheck,
  Search,
  Layers,
  FlaskConical,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Professional Epoxy & Coating Removal Services New England | Epoxy Designs, LLC",
  description:
    "Professional epoxy removal and floor stripping using diamond grinding & shot blasting. Clean substrate prep for new coatings. Get a free estimate today!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/removal",
  },
};

const benefits = [
  {
    icon: Trash2,
    title: "Clean Concrete Exposed",
    description:
      "Exposes clean, structurally sound concrete for the best possible new coating bond.",
  },
  {
    icon: ShieldCheck,
    title: "Eliminates Weak Layers",
    description:
      "Eliminates weak layers that cause delamination and premature system failure.",
  },
  {
    icon: FlaskConical,
    title: "Moisture Testing Access",
    description:
      "Allows proper moisture testing on bare slab to prevent hidden issues.",
  },
  {
    icon: Search,
    title: "Reveals Hidden Defects",
    description:
      "Reveals hidden cracks, spalls, and defects that need repair before coating.",
  },
  {
    icon: Layers,
    title: "Chemical Compatibility",
    description:
      "Ensures chemical compatibility with the new system for lasting results.",
  },
  {
    icon: Wrench,
    title: "Stable Foundation",
    description:
      "Creates a stable foundation for lasting results from your new epoxy system.",
  },
];

const features = [
  {
    title: "Coating Removal",
    description:
      "Complete removal of old epoxy, paint, urethane, and sealers to expose clean, sound concrete.",
  },
  {
    title: "Adhesive Removal",
    description:
      "Elimination of carpet glue, tile mastic, thin-set mortar, and other bonding residues from the slab.",
  },
  {
    title: "Slab Assessment",
    description:
      "Thorough inspection of the exposed concrete to identify cracks, spalls, and defects requiring repair.",
  },
];

const relatedServices = [
  {
    title: "Concrete Grinding",
    description:
      "Professional diamond grinding for optimal surface preparation and maximum epoxy adhesion.",
    imageSrc: "/images/concrete-grinding-hero.jpg",
    href: "/services/grinding",
  },
  {
    title: "Moisture Mitigation",
    description:
      "Vapor barrier systems that prevent hydrostatic pressure from compromising your epoxy floor.",
    imageSrc: "/images/moisture-mitigation-hero.jpg",
    href: "/services/moisture-mitigation",
  },
  {
    title: "Floor Preparation",
    description:
      "Complete surface preparation services — grinding, repair, and priming for lasting results.",
    imageSrc: "/images/concrete-grinding-hero.jpg",
    href: "/services/floor-preparation",
  },
];

const faqItems = [
  {
    question: "How is epoxy coating removed from concrete?",
    answer:
      "Epoxy coating is removed using diamond grinding, shot blasting, or scarifying equipment that mechanically strips the existing coating down to bare concrete. The method used depends on the type and thickness of the coating and the condition of the underlying slab.",
  },
  {
    question: "Why can't I just apply epoxy over old coatings?",
    answer:
      "Epoxy is only as strong as the surface it bonds to. If applied over failing paint, old epoxy, or adhesive residue, the new system will inherit those weaknesses. If the underlying layer releases from the concrete, the epoxy above it will delaminate as well.",
  },
  {
    question: "What types of coatings can be removed?",
    answer:
      "We remove all types of existing coatings including epoxy, urethane, paint, sealers, adhesives, carpet glue, vinyl tile mastic, thin-set mortar, and other flooring residues. Mechanical removal ensures all materials are stripped to bare concrete.",
  },
  {
    question: "How long does coating removal take?",
    answer:
      "The time required depends on the type of coating, the thickness, and the size of the area. Most residential projects can be completed in a day, while larger commercial installations may require additional time for thorough removal.",
  },
];

export default function RemovalPage() {
  return (
    <main>
      <PageHero
        title="Professional Coating Removal"
        subtitle="Professional removal of existing coatings, adhesives, and flooring materials — the essential first step to a successful epoxy installation."
        backgroundImage="/images/removal-hero.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Floor Preparation", href: "/services" },
          { label: "Coating Removal" },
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

      {/* Why It Matters */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why It Matters
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Start With a Clean Foundation
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Removal of existing coatings or flooring materials is a
                  critical first step before installing a new epoxy system. Epoxy
                  is only as strong as the surface it bonds to, and if it is
                  applied over failing paint, old epoxy, tile adhesive, glue
                  residue, or other compromised materials, the new system will
                  inherit those weaknesses. If the underlying layer releases from
                  the concrete, the epoxy above it will delaminate as well.
                </p>
                <p>
                  Old coatings can fail for many reasons — age, moisture
                  intrusion, improper preparation, or general wear and tear. Even
                  if an existing surface appears intact, it may have poor adhesion
                  below the surface. Adhesives from previous flooring systems —
                  such as carpet glue, vinyl tile mastic, or thin-set mortar —
                  must also be completely removed. These materials can interfere
                  with adhesion and prevent primers from penetrating the concrete
                  pores.
                </p>
                <p>
                  Removal also allows installers to properly assess the condition
                  of the slab. Cracks, spalls, control joints, and surface
                  imperfections are often hidden beneath old flooring materials.
                  Once the slab is exposed, these defects can be repaired using
                  epoxy patching compounds or crack repair systems before the main
                  coating is applied.
                </p>
                <p>
                  Proper removal also plays a role in moisture management. If an
                  old coating is trapping moisture beneath it, simply coating over
                  it can intensify hydrostatic pressure issues. Removing the
                  existing material allows moisture testing to be performed
                  directly on the slab and ensures that any necessary vapor
                  mitigation system is installed correctly.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/removal-1.jpg"
                  alt="Delaminated epoxy coating removal"
                  width={600}
                  height={450}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/removal-2.jpg"
                  alt="Old epoxy delaminating from substrate"
                  width={600}
                  height={450}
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
              What We Do
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Our Removal Services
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
              Explore other floor preparation services for your project.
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
        description="Contact us today for a free consultation and estimate on your removal project."
      />
    </main>
  );
}
