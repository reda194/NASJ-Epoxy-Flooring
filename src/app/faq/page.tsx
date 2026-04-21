import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { MessageSquare, Wrench, Paintbrush, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Flooring FAQ | Epoxy Designs, LLC",
  description:
    "Flooring questions answered by New England's epoxy experts. Browse our epoxy flooring FAQ for answers about costs, durability, installation & more!",
  alternates: {
    canonical: "https://epoxydesigns.net/faq",
  },
};

const processSteps = [
  {
    number: "1",
    icon: MessageSquare,
    title: "Consultation",
    description:
      "We start with a free on-site consultation to assess your space, discuss your vision, and provide a detailed estimate.",
  },
  {
    number: "2",
    icon: Wrench,
    title: "Surface Prep",
    description:
      "Our team grinds, repairs, and profiles your concrete to create the ideal surface for maximum adhesion and longevity.",
  },
  {
    number: "3",
    icon: Paintbrush,
    title: "Application",
    description:
      "We apply your chosen epoxy system with precision — multiple coats, flakes, quartz, or metallic finishes as selected.",
  },
  {
    number: "4",
    icon: CheckCircle,
    title: "Final Walkthrough",
    description:
      "We walk through the finished project together to ensure your complete satisfaction.",
  },
];

const generalFAQs = [
  {
    question: "What is epoxy flooring?",
    answer:
      "Epoxy flooring is a durable, high-performance coating applied over concrete floors. It consists of a resin and hardener that chemically bond to create a tough, seamless surface that's resistant to stains, chemicals, and heavy traffic.",
  },
  {
    question: "How long does epoxy flooring last?",
    answer:
      "With proper installation and care, epoxy flooring can last 15-20+ years in residential settings and 5-10 years in high-traffic commercial environments. The longevity depends on the system chosen, surface preparation, and maintenance.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve all of New England including Massachusetts, New Hampshire, Connecticut, Rhode Island, Maine, and Vermont. Contact us to confirm service availability in your specific area.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes, Epoxy Designs is fully licensed and insured. We carry general liability insurance and workers' compensation coverage for your peace of mind.",
  },
];

const installationFAQs = [
  {
    question: "How long does an epoxy floor installation take?",
    answer:
      "Most residential installations take 1-2 days. Commercial and industrial projects may take longer depending on square footage, system complexity, and surface preparation requirements.",
  },
  {
    question: "What surface preparation is required?",
    answer:
      "We perform diamond grinding, crack repair, joint stabilization, and moisture testing before any coating is applied. Proper surface preparation is the most critical step for long-term adhesion and durability.",
  },
  {
    question: "Can epoxy be installed over existing coatings?",
    answer:
      "Existing coatings must be completely removed through mechanical grinding before new epoxy can be applied. This ensures proper adhesion to the concrete substrate.",
  },
  {
    question: "What is the curing time for epoxy floors?",
    answer:
      "Light foot traffic is typically safe after 24 hours. Full chemical cure and heavy traffic readiness is achieved in 5-7 days depending on the system and environmental conditions.",
  },
];

const costFAQs = [
  {
    question: "How much does epoxy flooring cost?",
    answer:
      "Pricing varies based on square footage, system selection, surface condition, and preparation requirements. We provide free, detailed estimates with transparent pricing and no hidden fees.",
  },
  {
    question: "Do you offer financing?",
    answer:
      "Yes, we partner with several financing companies to offer flexible payment plans including 0% financing options for qualified buyers.",
  },
  {
    question: "What factors affect the cost of epoxy flooring?",
    answer:
      "Key factors include square footage, the specific flooring system selected, required surface preparation, crack and joint repair needs, moisture mitigation requirements, and any special design elements.",
  },
];

const productsFAQs = [
  {
    question: "What epoxy systems do you offer?",
    answer:
      "We offer metallic epoxy, flake (chip) systems, quartz broadcast, neat epoxy, sand broadcast, slurry coat, urethane cement, ESD epoxy, sealed concrete, wood coatings, and epoxy cove base systems.",
  },
  {
    question: "Which epoxy system is best for my garage?",
    answer:
      "For most residential garages, we recommend either a full-broadcast flake system or a metallic epoxy. Flake systems offer excellent durability and slip resistance, while metallic epoxy provides a premium, custom look. We'll help you choose during your free consultation.",
  },
  {
    question: "Can I customize the color and design?",
    answer:
      "Absolutely! We offer a wide range of color options and design possibilities. Flake systems come in numerous blend options, and metallic epoxy creates unique, one-of-a-kind patterns. We work with you to achieve your desired look.",
  },
];

export default function FaqPage() {
  return (
    <main>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our epoxy flooring services. Can't find what you're looking for? Contact us directly."
        backgroundImage="/images/gallery/job-chateau-2.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />

      {/* Our Process */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Process
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              From Consultation to Completion
            </h2>
            <p className="mt-4 text-base text-muted">
              We make the process simple and stress-free.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="size-7" />
                </div>
                <div className="mx-auto mt-3 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General FAQ */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              General
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
              General Questions
            </h2>
          </div>
          <div className="mt-8">
            <FAQAccordion items={generalFAQs} />
          </div>
        </div>
      </section>

      {/* Installation FAQ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Installation
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Installation Questions
            </h2>
          </div>
          <div className="mt-8">
            <FAQAccordion items={installationFAQs} />
          </div>
        </div>
      </section>

      {/* Cost & Maintenance FAQ */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Cost &amp; Maintenance
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Cost &amp; Maintenance Questions
            </h2>
          </div>
          <div className="mt-8">
            <FAQAccordion items={costFAQs} />
          </div>
        </div>
      </section>

      {/* Products & Options FAQ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Products &amp; Options
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
              Products &amp; Options Questions
            </h2>
          </div>
          <div className="mt-8">
            <FAQAccordion items={productsFAQs} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Still Have Questions?"
        description="Our team is here to help. Reach out for a free consultation and we'll answer all your questions."
      />
    </main>
  );
}
