import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { ServiceCard } from "@/components/service-card";
import {
  Zap,
  ShieldCheck,
  Cpu,
  CircuitBoard,
  Layers,
  Microscope,
} from "lucide-react";

export const metadata: Metadata = {
  title: "ESD Flooring - Electrostatic Dissipative Epoxy | Epoxy Designs, LLC",
  description:
    "Electrostatic dissipative epoxy flooring for data centers, labs & electronics manufacturing. Certified ESD flooring systems. Request a free consultation!",
  alternates: {
    canonical: "https://epoxydesigns.net/services/esd",
  },
};

const benefits = [
  {
    icon: Zap,
    title: "Static Dissipation Control",
    description:
      "Controls and dissipates static electricity safely through conductive materials within the coating.",
  },
  {
    icon: ShieldCheck,
    title: "Equipment Protection",
    description:
      "Protects sensitive electronics and equipment from damaging electrostatic discharge.",
  },
  {
    icon: CircuitBoard,
    title: "Copper Grounding Grid",
    description:
      "Embedded copper strips connected to an approved grounding point create a continuous discharge pathway.",
  },
  {
    icon: Cpu,
    title: "Industry Standards",
    description:
      "Meets industry standards for electrostatic dissipation with consistent electrical resistance.",
  },
  {
    icon: Layers,
    title: "Seamable & Durable",
    description:
      "Seamless, durable, and chemical-resistant surface that maintains electrical properties across the entire floor.",
  },
  {
    icon: Microscope,
    title: "Precision Environments",
    description:
      "Essential for high-tech and precision environments including clean rooms and laboratories.",
  },
];

const features = [
  {
    title: "Static Dissipation Control",
    description:
      "Conductive materials within the coating safely channel static electricity through the floor to a grounded system, preventing dangerous discharge.",
  },
  {
    title: "Copper Grounding Grid",
    description:
      "Embedded copper strips connected to an approved grounding point create a continuous pathway for safe electrostatic discharge across the entire floor.",
  },
  {
    title: "Precision Environment Ready",
    description:
      "Maintains consistent electrical resistance within industry-standard ranges, protecting sensitive electronics, data, and precision equipment.",
  },
];

const relatedServices = [
  {
    title: "Urethane Cement",
    description:
      "A heavy-duty cementitious urethane hybrid system engineered for extreme thermal, chemical, and physical demands.",
    imageSrc: "/images/gallery/urethane-cement.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "Neat Epoxy",
    description:
      "A solid-color, high-performance coating system offering a clean, professional finish with excellent chemical and abrasion resistance.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
  {
    title: "Slurry Coat",
    description:
      "A high-build, aggregate-reinforced coating system that delivers enhanced durability, thickness, and slip resistance.",
    imageSrc: "/images/gallery/slurry-produce.jpg",
    href: "/services/slurry",
  },
];

const faqItems = [
  {
    question: "What is ESD epoxy flooring?",
    answer:
      "ESD (electrostatic dissipative) epoxy flooring is a specialized coating system designed to safely control and dissipate static electricity. It contains conductive materials that channel static charges through the floor to a grounding point, protecting sensitive electronics and equipment from electrostatic discharge.",
  },
  {
    question: "Where is ESD flooring used?",
    answer:
      "ESD flooring is commonly used in electronics manufacturing facilities, laboratories, data centers, pharmaceutical plants, clean rooms, aerospace environments, and areas where combustible materials are handled — anywhere static discharge could damage products or create safety hazards.",
  },
  {
    question: "How does ESD epoxy work?",
    answer:
      "ESD epoxy systems incorporate conductive or dissipative materials within the coating structure, along with embedded copper grounding strips. This allows static electricity to flow safely through the floor and into a properly grounded system, rather than building up on surfaces or personnel.",
  },
  {
    question: "What are the resistance requirements for ESD floors?",
    answer:
      "ESD flooring maintains electrical resistance within a specified range, typically measured in ohms, to meet industry standards for electrostatic dissipation. The system is tested after installation to verify it performs within the required resistance range for the intended application.",
  },
];

export default function ESDPage() {
  return (
    <main>
      <PageHero
        title="ESD Epoxy"
        subtitle="A specialized electrostatic dissipative coating system engineered to safely control and discharge static electricity in sensitive environments."
        backgroundImage="/images/gallery/esd-industrial.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Flooring Systems", href: "/services" },
          { label: "ESD Epoxy" },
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

      {/* Why ESD Epoxy */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                Why ESD Epoxy
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
                Protect What Matters Most
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  ESD epoxy flooring (Electrostatic Dissipative epoxy) is a
                  specialized resinous coating system designed to control and
                  safely dissipate static electricity. In environments where
                  sensitive electronics, volatile materials, or precision
                  equipment are present, uncontrolled static discharge can cause
                  product damage, data loss, equipment malfunction, or even
                  safety hazards. An ESD epoxy system incorporates conductive or
                  dissipative materials within the coating structure, allowing
                  static electricity to flow safely through the floor and into a
                  properly grounded system rather than building up on surfaces or
                  personnel.
                </p>
                <p>
                  These systems are most commonly used in electronics
                  manufacturing facilities, laboratories, data centers,
                  pharmaceutical plants, clean rooms, aerospace environments, and
                  areas where combustible materials are handled. Even a small
                  electrostatic discharge can damage microchips or sensitive
                  circuit boards, resulting in costly defects. ESD flooring helps
                  maintain a controlled static environment by keeping electrical
                  resistance within a specified range, typically measured in ohms
                  to meet industry standards for electrostatic dissipation.
                </p>
                <p>
                  An ESD epoxy system typically consists of multiple layers,
                  including a primer, a conductive base coat, embedded copper
                  grounding strips, and a specialized dissipative topcoat. The
                  copper grounding grid is connected to an approved grounding
                  point, creating a continuous pathway for static energy to
                  discharge safely. The finished surface remains seamless,
                  durable, and easy to clean, while maintaining consistent
                  electrical properties across the entire floor area. Proper
                  installation and testing are critical to ensure the system
                  performs within the required resistance range.
                </p>
                <p>
                  Beyond static control, ESD epoxy floors still provide the
                  durability and chemical resistance expected from
                  high-performance resinous coatings. They resist abrasion,
                  moisture, and common industrial contaminants while maintaining
                  a smooth, professional appearance. When installed over properly
                  prepared concrete with the correct surface profile and
                  grounding configuration, an ESD epoxy system offers both
                  structural durability and controlled electrostatic performance,
                  making it an essential solution for high-tech and
                  precision-driven environments.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/esd-industrial.jpg"
                  alt="ESD epoxy industrial installation"
                  width={600}
                  height={450}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/gallery/esd-diagram.png"
                  alt="Antistatic flooring system diagram"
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
              What You Get
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              ESD Epoxy Features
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
        description="Contact us today for a free consultation and estimate on your ESD epoxy flooring project."
      />
    </main>
  );
}
