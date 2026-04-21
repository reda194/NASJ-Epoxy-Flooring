import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Epoxy Flooring in Maine | Epoxy Designs, LLC",
  description:
    "Professional epoxy flooring in Maine. Residential, commercial & industrial floor coatings in Portland, Lewiston, Bangor & all of ME. Get a free estimate!",
  alternates: {
    canonical: "https://epoxydesigns.net/areas/epoxy-flooring-maine",
  },
};

const cities = [
  "Portland", "Lewiston", "Bangor", "South Portland", "Auburn", "Biddeford",
  "Sanford", "Brunswick", "Scarborough", "Westbrook", "Saco", "Augusta",
  "Gorham", "Windham", "Waterville", "Kennebunk", "Old Orchard Beach", "Falmouth",
  "Yarmouth", "Kittery", "Wells", "Cape Elizabeth", "Freeport", "Topsham",
];

const flooringSystems = [
  { title: "Neat Epoxy", description: "Solid-color epoxy coating for a clean, uniform finish.", href: "/services/neat" },
  { title: "Flake Epoxy", description: "Decorative vinyl flake system — the most popular residential choice.", href: "/services/flake" },
  { title: "Quartz Epoxy", description: "Quartz aggregate broadcast for superior slip resistance and durability.", href: "/services/quartz" },
  { title: "Metallic Epoxy", description: "Stunning one-of-a-kind metallic finishes with high-gloss reflections.", href: "/services/metallic" },
  { title: "Sand Broadcast", description: "Industrial-grade textured surface for maximum slip resistance.", href: "/services/sand" },
  { title: "Sealed Concrete", description: "Protective sealing that preserves the natural concrete look.", href: "/services/concrete-coatings" },
];

export default function MainePage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring in Maine"
        subtitle="Professional epoxy floor coating installation serving residential, commercial, and industrial clients throughout Maine. From Portland to Bangor, we deliver premium flooring systems built for the Pine Tree State."
        backgroundImage="/images/gallery/maine-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service Area" },
          { label: "Maine" },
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
              Maine Epoxy Flooring
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Built for the Pine Tree State
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Epoxy Designs serves residential, commercial, and industrial clients across Maine. Whether you need a garage floor coating in Portland, a warehouse floor system in Lewiston, or a commercial kitchen installation in Bangor, we bring the same professional-grade equipment, materials, and expertise to every project.
              </p>
              <p>
                Maine&apos;s rugged climate demands properly installed flooring systems. Harsh winters with heavy snow and ice, relentless freeze-thaw cycles, and road salt tracked indoors create punishing conditions for garage and warehouse floors. Along the coast, humidity and salt air add another layer of wear that unprotected concrete simply cannot withstand. Our epoxy systems are specifically selected for their resistance to these conditions, and our installation process includes thorough moisture testing and mitigation when needed.
              </p>
              <p>
                From the growing Portland metro commercial corridor to the tourist and hospitality industry throughout Maine&apos;s coastal communities, businesses need floors that can handle heavy foot traffic, spills, and constant cleaning. Industrial facilities and manufacturing plants across the state rely on our high-build epoxy, quartz broadcast, sand broadcast, urethane cement, and specialty formulations designed for the most demanding environments.
              </p>
              <p>
                Every project starts with a free on-site consultation. We evaluate your concrete condition, discuss your performance requirements and aesthetic preferences, and recommend the right system for your space. Contact us today to schedule your consultation anywhere in Maine.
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
              And all surrounding communities throughout Maine.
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
              Flooring Systems Available in Maine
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
        title="Ready to Transform Your Maine Property?"
        description="Contact us today for a free on-site consultation and estimate anywhere in Maine."
      />
    </main>
  );
}
