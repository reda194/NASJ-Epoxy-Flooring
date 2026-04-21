import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Layers,
  ShieldCheck,
  Paintbrush,
  Droplets,
  Ruler,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Concrete Grinding for Epoxy Flooring New England | Epoxy Designs, LLC",
  description:
    "Professional concrete grinding and surface preparation for lasting epoxy adhesion. Diamond grinding with proper CSP profiles. Get a free estimate today!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/grinding",
  },
};

const benefits = [
  {
    icon: Layers,
    title: "Proper Surface Profile",
    description:
      "Creates proper surface profile for maximum adhesion and coating longevity.",
  },
  {
    icon: Paintbrush,
    title: "Contaminant Removal",
    description:
      "Removes laitance, contaminants, and old sealers to expose clean concrete.",
  },
  {
    icon: Droplets,
    title: "Deep Penetration",
    description:
      "Opens concrete pores for deep epoxy penetration and strong mechanical bond.",
  },
  {
    icon: Ruler,
    title: "Level Surface",
    description:
      "Levels minor imperfections for a smooth, consistent finished surface.",
  },
  {
    icon: ShieldCheck,
    title: "Prevents Failure",
    description:
      "Prevents peeling, bubbling, and delamination by ensuring proper adhesion.",
  },
  {
    icon: Wrench,
    title: "Industry-Standard Equipment",
    description:
      "Professional diamond grinding equipment for consistent, measurable results.",
  },
];

const features = [
  {
    title: "Surface Profiling",
    description:
      "Creating the ideal concrete surface profile (CSP) for maximum epoxy adhesion and coating longevity.",
  },
  {
    title: "Coating Removal",
    description:
      "Complete removal of old coatings, paints, sealers, and adhesives to prepare a clean substrate.",
  },
  {
    title: "Sealed Concrete",
    description:
      "Protective concrete sealers that guard against stains, moisture, and wear while enhancing the natural look of your floor.",
  },
];

const relatedServices = [
  {
    title: "Floor Preparation",
    description:
      "The most critical step in any epoxy project — grinding, repair, and priming for long-term adhesion.",
    imageSrc: "/images/concrete-grinding-hero.jpg",
    href: "/services/floor-preparation",
  },
  {
    title: "Coating Removal",
    description:
      "Professional removal of existing coatings, adhesives, and flooring materials for a clean foundation.",
    imageSrc: "/images/removal-hero.jpg",
    href: "/services/removal",
  },
  {
    title: "Moisture Mitigation",
    description:
      "Vapor barrier systems that prevent hydrostatic pressure from compromising your epoxy floor.",
    imageSrc: "/images/moisture-mitigation-hero.jpg",
    href: "/services/moisture-mitigation",
  },
];

const faqItems = [
  {
    question: "What is concrete grinding for epoxy?",
    answer:
      "Concrete grinding is a surface preparation method that uses diamond-segmented tooling to mechanically abrade the concrete surface. It creates the ideal concrete surface profile (CSP) needed for epoxy coatings to achieve maximum adhesion and long-term performance.",
  },
  {
    question: "What is a Concrete Surface Profile (CSP)?",
    answer:
      "CSP refers to the texture or roughness of the concrete surface after preparation, as defined by the International Concrete Repair Institute (ICRI). The CSP scale ranges from CSP 1 (very smooth) to CSP 10 (very rough). Most epoxy systems require a CSP between 2 and 4.",
  },
  {
    question: "Why is grinding better than acid etching?",
    answer:
      "Unlike acid etching, which can be inconsistent and does not reliably remove contaminants or laitance, mechanical grinding provides a predictable and measurable result. It also allows installers to address minor surface imperfections, high spots, and weak areas in the slab before coatings are applied.",
  },
  {
    question: "How long does concrete grinding take?",
    answer:
      "The time required depends on the size of the area, the condition of the concrete, and the existing coatings or contaminants. Most residential garages can be ground in a few hours, while larger commercial spaces may take a full day or more.",
  },
];

export default function GrindingPage() {
  return (
    <main>
      <PageHero
        title="Concrete Grinding"
        subtitle="Professional concrete grinding for optimal surface preparation. The foundation of every lasting epoxy floor."
        backgroundImage="/images/concrete-grinding-hero.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Floor Preparation", href: "/services" },
          { label: "Concrete Grinding" },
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
                The Most Critical Step in Epoxy Installation
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Concrete grinding is one of the most critical steps in
                  preparing a slab prior to epoxy installation. Epoxy coatings do
                  not bond properly to smooth, sealed, or contaminated concrete
                  surfaces. Instead, they require a properly prepared substrate
                  that allows the material to mechanically anchor into the
                  concrete. Grinding removes surface contaminants such as dirt,
                  oils, curing compounds, sealers, adhesives, paint, and
                  laitance — the weak, dusty layer that often forms on the top of
                  freshly poured slabs.
                </p>
                <p>
                  A key concept in proper surface preparation is achieving the
                  correct Concrete Surface Profile (CSP). CSP refers to the
                  texture or roughness of the concrete surface after preparation,
                  as defined by the International Concrete Repair Institute
                  (ICRI). The CSP scale ranges from CSP 1 (very smooth, almost
                  flat) to CSP 10 (very rough and heavily textured). For most
                  epoxy coating systems, a CSP between 2 and 4 is required.
                </p>
                <p>
                  Mechanical grinding using professional diamond grinders is the
                  preferred method for achieving the correct CSP for epoxy
                  floors. Diamond tooling abrades the surface uniformly, opening
                  the pores of the concrete and creating a consistent profile
                  across the slab. Achieving the proper CSP is not just about
                  texture — it is about creating a true mechanical bond. Epoxy
                  locks into the microscopic peaks and valleys created during
                  grinding, dramatically increasing adhesion strength and
                  long-term performance.
                </p>
                <p>
                  Grinding also plays a critical role in moisture management. By
                  opening the pores of the concrete, installers can better assess
                  slab conditions and ensure that primers or vapor mitigation
                  systems properly penetrate the substrate. Ultimately, grinding
                  concrete prior to epoxy installation is about building a strong
                  foundation for a multi-layer system designed to last for years
                  under traffic, impact, and environmental stress.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/concrete-grinding-hero.jpg"
                alt="Concrete grinding and surface preparation"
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
              What We Do
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Our Grinding Services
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
        description="Contact us today for a free consultation and estimate on your concrete grinding project."
      />
    </main>
  );
}
