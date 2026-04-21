import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Epoxy Flooring in Rhode Island | Epoxy Designs, LLC",
  description:
    "Professional epoxy flooring in Rhode Island. Residential, commercial & industrial floor coatings in Providence, Warwick & all of RI. Get a free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/areas/epoxy-flooring-rhode-island",
  },
};

const cities = [
  "Providence", "Warwick", "Cranston", "Pawtucket", "East Providence", "Woonsocket", "Newport",
  "Central Falls", "Westerly", "North Providence", "South Kingstown", "West Warwick", "Coventry",
  "Cumberland", "Lincoln", "Johnston", "North Kingstown", "Bristol", "Barrington", "Smithfield",
  "Middletown", "East Greenwich",
];

const flooringSystems = [
  { title: "Neat Epoxy", description: "Solid-color epoxy coating for a clean, uniform finish.", href: "/services/neat" },
  { title: "Flake Epoxy", description: "Decorative vinyl flake system — the most popular residential choice.", href: "/services/flake" },
  { title: "Quartz Epoxy", description: "Quartz aggregate broadcast for superior slip resistance and durability.", href: "/services/quartz" },
  { title: "Metallic Epoxy", description: "Stunning one-of-a-kind metallic finishes with high-gloss reflections.", href: "/services/metallic" },
  { title: "Urethane Cement", description: "Extreme chemical and thermal resistance for commercial kitchens.", href: "/services/urethane-cement" },
  { title: "Sealed Concrete", description: "Protective sealing that preserves the natural concrete look.", href: "/services/concrete-coatings" },
];

export default function RhodeIslandPage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring in Rhode Island"
        subtitle="Professional epoxy floor coating installation serving residential, commercial, and industrial clients throughout Rhode Island. From Providence to Newport, we deliver premium flooring systems built for the Ocean State."
        backgroundImage="/images/gallery/rhode-island-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Areas" },
          { label: "Rhode Island" },
        ]}
        cta={[
          { label: "Get Free Quote", href: "/contact" },
          { label: "Call (978) 267-5448", href: "tel:+19782675448", variant: "outline" },
        ]}
      />

      {/* Overview */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Rhode Island Epoxy Flooring
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Trusted Across the Ocean State
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Epoxy Designs provides professional epoxy flooring installation throughout Rhode Island. Whether you are a homeowner in the Providence metro area looking to upgrade your garage, a business owner along the Warwick and Cranston commercial corridors needing a durable showroom floor, or a property manager in Newport maintaining luxury residential spaces, we have the expertise and equipment to deliver a high-performance flooring system tailored to your needs.
              </p>
              <p>
                Rhode Island properties face unique challenges from the state&apos;s coastal environment. Constant exposure to salt air, elevated humidity levels, and seasonal weather shifts — including harsh winters with freeze-thaw cycles — can take a serious toll on unprotected concrete. Our coating systems are specifically selected and installed to withstand these coastal conditions. We use commercial-grade epoxy, polyaspartic, and urethane products that resist moisture infiltration, salt corrosion, chemical exposure, and temperature extremes, ensuring your floor performs reliably year after year.
              </p>
              <p>
                Despite being the smallest state, Rhode Island has densely packed commercial and residential areas that demand top-quality flooring solutions. From residential garages and basements to commercial showrooms, restaurants, healthcare facilities, and industrial warehouses throughout the Providence metro area, we serve every sector across the state. Our team handles complete project management including concrete evaluation, surface preparation with industrial diamond grinding, moisture testing, crack repair, and multi-coat system installation.
              </p>
              <p>
                Every project begins with a free on-site consultation where we assess your concrete, discuss your goals, and recommend the right system for your space and budget. Contact us today to schedule your consultation anywhere in Rhode Island.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Coverage Area
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Cities We Serve
            </h2>
          </div>
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="flex flex-wrap justify-center gap-2">
              {cities.map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-border bg-white px-3 py-1.5 text-sm text-navy"
                >
                  {city}
                </span>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted">
              And all surrounding communities throughout Rhode Island.
            </p>
          </div>
        </div>
      </section>

      {/* Flooring Systems */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Systems
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Flooring Systems Available in Rhode Island
            </h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {flooringSystems.map((system) => (
              <Link
                key={system.href}
                href={system.href}
                className="group rounded-xl border border-border bg-white p-5 transition-all hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,113,206,0.15)]"
              >
                <h3 className="font-heading text-base font-bold text-navy group-hover:text-primary">
                  {system.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{system.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Transform Your Rhode Island Property?"
        description="Contact us today for a free on-site consultation and estimate anywhere in Rhode Island."
      />
    </main>
  );
}
