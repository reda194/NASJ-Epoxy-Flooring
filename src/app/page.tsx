import Link from "next/link";
import { ArrowRight, Shield, Wrench, Clock, Gem } from "lucide-react";

import { HeroSection } from "@/components/hero-section";
import { StatsBar } from "@/components/stats-bar";
import { ServiceCard } from "@/components/service-card";
import { FAQAccordion } from "@/components/faq-accordion";
import type { FAQItem } from "@/components/faq-accordion";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { ServiceAreasMap } from "@/components/service-areas-map";
import { CTASection } from "@/components/cta-section";

const services = [
  {
    title: "Flake Epoxy",
    description:
      "Decorative chips with endless color options. Perfect for garages and basements.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/flake",
  },
  {
    title: "Metallic Epoxy",
    description:
      "Stunning 3D effects with flowing metallic pigments. One-of-a-kind floors.",
    imageSrc: "/images/gallery/metallic-1.jpg",
    href: "/services/metallic",
  },
  {
    title: "Quartz Epoxy",
    description:
      "Broadcast quartz for heavy-duty commercial and industrial applications.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Solid Epoxy",
    description:
      "Clean, seamless finish in any color. Classic look with maximum durability.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/neat",
  },
];

const whyChooseFeatures = [
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description:
      "We stand behind every installation with our commitment to excellence and industry-leading warranty coverage.",
  },
  {
    icon: Wrench,
    title: "Professional Prep Work",
    description:
      "Diamond grinding ensures perfect adhesion and long-lasting results. The foundation of every great floor.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description:
      "Most residential projects completed in just 2-3 days. Minimal disruption, maximum results.",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "Commercial-grade epoxy systems that outperform the competition. Only the best for your space.",
  },
];

const faqItems: FAQItem[] = [
  {
    question: "What is epoxy flooring?",
    answer:
      "Epoxy flooring is a resinous coating system made from epoxy resin and a polyamine hardener. When mixed together, they create a durable, chemical-resistant surface that bonds permanently to concrete. The result is a seamless, high-gloss finish that is incredibly strong and easy to maintain.",
  },
  {
    question: "How long does installation take?",
    answer:
      "Most residential projects are completed in 1-3 days depending on the size and complexity of the job. Larger commercial or industrial projects may take longer. We work efficiently to minimize disruption while ensuring a flawless finish.",
  },
  {
    question: "How long does epoxy flooring last?",
    answer:
      "With proper installation and maintenance, epoxy flooring can last 15-20 years or more in residential settings. Commercial and industrial floors may need refreshing sooner depending on traffic levels, but our systems are engineered for maximum longevity.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes! We provide free, no-obligation estimates for all potential projects. Simply contact us through our website or give us a call, and we'll schedule a convenient time to assess your space and provide a detailed quote.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Stats Bar */}
      <StatsBar />

      {/* 3. Our Flooring Systems */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Our Flooring Systems
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-muted">
              Explore our range of premium epoxy flooring solutions designed for
              every space and application.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.href}
                title={service.title}
                description={service.description}
                imageSrc={service.imageSrc}
                href={service.href}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-8 py-3 text-base font-semibold text-primary transition-all hover:bg-primary hover:text-white"
            >
              View All Services
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Epoxy Designs? */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Why Choose Epoxy Designs?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-muted">
              We combine craftsmanship, premium materials, and unmatched service
              to deliver floors that exceed expectations.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-border bg-white p-6 text-center transition-all hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="size-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-6">
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-muted">
              Get answers to the most common questions about epoxy flooring.
            </p>
          </div>

          <FAQAccordion items={faqItems} />

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-base font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              View All FAQs
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <TestimonialCarousel />

      {/* 7. Service Areas */}
      <ServiceAreasMap />

      {/* 8. CTA Section */}
      <CTASection />
    </main>
  );
}
