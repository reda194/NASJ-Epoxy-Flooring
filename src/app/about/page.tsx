import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { Users, Award, Star, Briefcase, CheckCircle, Heart, Lightbulb, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - New England Flooring Company | Epoxy Designs, LLC",
  description:
    "Meet the team behind Epoxy Designs, a New England flooring company founded by Adam Peavey & Tony Naser. Professional epoxy flooring across MA, NH, RI, ME & CT.",
  alternates: {
    canonical: "https://epoxydesigns.net/about",
  },
};

const stats = [
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Star, value: "100%", label: "Satisfaction Rate" },
  { icon: Briefcase, value: "28+", label: "Featured Projects" },
  { icon: Star, value: "5.0", label: "Google Rating" },
];

const values = [
  {
    icon: CheckCircle,
    title: "Quality First",
    description:
      "We never cut corners. Every installation uses premium materials and proven techniques for lasting results.",
  },
  {
    icon: Heart,
    title: "Customer Focus",
    description:
      "Your satisfaction is our priority. We listen, communicate, and deliver on our promises every time.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "Honest pricing, transparent communication, and standing behind our work with comprehensive warranties.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying current with the latest epoxy technologies and techniques to offer you the best solutions.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring Specialists"
        subtitle="Professional resinous flooring company serving residential, commercial, and industrial clients throughout New England."
        backgroundImage="/images/gallery/job-langdon-1.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      {/* Founders Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Team
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Meet the Founders
            </h2>
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            {/* Founders Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/team/founders.jpg"
                alt="Adam Peavey and Tony Naser, co-founders of Epoxy Designs LLC"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Founders Bio */}
            <div>
              <h3 className="font-heading text-2xl font-bold text-navy">
                Adam Peavey &amp; Tony Naser
              </h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary">
                Co-Founders
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  Epoxy Designs was never built on doing the easy work. What began as
                  transforming a single room quickly turned into an obsession with
                  mastering the most complex forms of epoxy flooring. While many start
                  with basic coatings, we chose to begin with designer metallic epoxy
                  systems and advanced multi-layer resin installations. We didn&apos;t ease
                  into the industry — we immersed ourselves in its most demanding
                  applications. That decision shaped the standard we operate by today.
                </p>
                <p>
                  Metallic epoxy floors are unforgiving and technical, requiring precision
                  timing, environmental control, and complete command of the material.
                  There is no hiding mistakes in reflective pigments and high-build resin
                  systems. Mastering these installations forced us to develop discipline,
                  patience, and technical accuracy at an accelerated pace. We invested in
                  professional diamond grinding equipment, proper surface profiling
                  methods, and industrial-grade materials from the beginning. Excellence
                  was never optional — it was the baseline.
                </p>
                <p>
                  We quickly learned that true performance in epoxy flooring starts beneath
                  the surface. Proper concrete preparation, crack repair, joint
                  stabilization, and moisture vapor mitigation became foundational to every
                  project. We built our reputation on doing what others skip — the work no
                  one sees but everyone benefits from. That commitment allowed us to
                  engineer coating systems, not just install floors. Preparation became our
                  competitive advantage.
                </p>
                <p>
                  Those early decisions built Epoxy Designs into what it is today. Taking
                  on high-end, designer epoxy projects from the start accelerated our
                  growth and refined our systems. We do not shy away from complexity — we
                  pursue it. Whether residential, commercial, or industrial epoxy flooring,
                  we approach every space with the same uncompromising mindset. Precision,
                  preparation, and performance remain non-negotiable.
                </p>
                <p>
                  Today, Epoxy Designs represents disciplined craftsmanship backed by
                  technical mastery. We combine luxury aesthetics with engineered durability
                  in every coating system we install. Our standards continue to evolve as
                  new technologies and installation methods raise the bar in the epoxy
                  flooring industry. We study, refine, and improve relentlessly. What began
                  as one ambitious project became a company built on the belief that elite
                  results come from embracing the hardest challenges first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Story
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              From Passion to Professional Craftsmanship
            </h2>
          </div>

          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-muted">
            <p>
              Epoxy Designs was founded by Adam Peavey and Tony Naser after becoming
              fascinated with the transformation process — how worn, damaged concrete can
              be restored into a seamless, long-lasting surface. What began as a passion
              for epoxy flooring has grown into a professional resinous flooring company
              serving residential, commercial, and industrial clients throughout
              Massachusetts, New Hampshire, Rhode Island, Maine, and Connecticut. Our
              mission is simple: deliver high-performance epoxy flooring systems that
              combine durability, protection, and refined design.
            </p>
            <p>
              We specialize in advanced resinous flooring systems, including metallic epoxy
              floors, flake (chip) systems, quartz broadcast coatings, slurry systems,
              urethane cement flooring, ESD epoxy, and heavy-duty commercial and
              industrial epoxy coatings. Our epoxy flooring installations are engineered to
              be significantly stronger than untreated concrete, creating seamless surfaces
              built to resist impact, moisture, chemicals, heavy traffic, and daily wear.
            </p>
            <p>
              As a trusted epoxy flooring contractor in Massachusetts and New Hampshire —
              and proudly serving Rhode Island, Maine, and Connecticut — we approach every
              installation with technical precision and attention to detail. Whether we are
              installing a luxury residential garage floor in Boston, a commercial epoxy
              coating in Manchester, NH, or a heavy-duty industrial resinous floor anywhere
              in New England, our focus remains on engineered longevity and professional
              craftsmanship.
            </p>
            <p>
              At Epoxy Designs, customer satisfaction drives everything we do. From
              consultation to final topcoat, our team is committed to delivering durable
              epoxy flooring solutions designed for real-world performance. What started as
              an infatuation with transformation has grown into a company dedicated to
              building seamless, high-performance resinous flooring systems that stand the
              test of time across New England.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white p-6 text-center shadow-md"
              >
                <stat.icon className="mx-auto size-8 text-primary" />
                <p className="mt-3 font-heading text-3xl font-bold text-navy">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
            >
              View Our Portfolio
              <span className="text-xs opacity-80">See our completed projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Values
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              What Drives Us Every Day
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-border bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <value.icon className="size-7" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Work With Us?"
        description="Contact us today for a free consultation and estimate on your epoxy flooring project."
      />
    </main>
  );
}
