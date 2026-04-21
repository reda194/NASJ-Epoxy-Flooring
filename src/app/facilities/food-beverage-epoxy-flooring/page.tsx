import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Beef,
  Beer,
  Wine,
  Croissant,
  MilkOff,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Food & Beverage Epoxy Flooring | USDA & FDA Compliant Floor Coatings | Epoxy Designs, LLC",
  description:
    "USDA & FDA compliant epoxy flooring for food processing plants, breweries, wineries, bakeries & dairy facilities. Thermal shock resistant, seamless & sanitary. Free quote!",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/food-beverage-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Beef,
    title: "Food Processing Plants",
    id: "food-processing-plants",
    description:
      "Food processing plants demand flooring that meets stringent USDA and FDA compliance standards while enduring relentless daily abuse from heavy equipment, chemical wash-downs, and extreme temperature swings. Our urethane cement systems create a monolithic, non-porous surface that eliminates joints and seams where bacteria, mold, and contaminants can harbor — a critical requirement for facilities subject to regular health inspections and HACCP protocols. Thermal shock resistance is equally vital in food processing, where floors may transition from sub-zero freezer zones to hot production areas within feet of each other.",
    benefits: [
      "USDA & FDA compliant, seamless surface",
      "Resists caustic CIP solutions and organic acids",
      "Thermal shock rated for freezer-to-production zones",
      "Eliminates bacterial harborage points",
    ],
  },
  {
    icon: Beer,
    title: "Breweries",
    id: "breweries",
    description:
      "Brewery floors face a uniquely aggressive combination of organic acids, sugars, yeast byproducts, and constant moisture that can destroy ordinary concrete and standard epoxy coatings within months. Our USDA-compliant urethane cement flooring is specifically engineered to resist lactic acid, phosphoric acid, and the caustic CIP solutions used to sanitize fermentation tanks, brite tanks, and kegging lines. Thermal shock is a daily reality in brewing operations, where hot wort transfers, steam-cleaned equipment, and cold-water rinses create rapid temperature fluctuations.",
    benefits: [
      "Resists lactic acid, phosphoric acid & CIP chemicals",
      "Thermal shock rated for hot wort and cold rinses",
      "Anti-slip texture for perpetually wet floors",
      "Seamless surface for fast, thorough sanitation",
    ],
  },
  {
    icon: Wine,
    title: "Wineries",
    id: "wineries",
    description:
      "Winery production floors must withstand the relentless assault of tartaric acid, sulfites, tannins, and other wine byproducts that aggressively attack unprotected concrete and inferior coatings. Our FDA-compliant urethane cement systems provide a chemically inert barrier that resists prolonged exposure to these organic acids, ensuring the production floor remains intact through decades of crush seasons and barrel transfers.",
    benefits: [
      "Resists tartaric acid, sulfites & tannins",
      "Prevents Brettanomyces contamination",
      "Integrated cove base at walls & columns",
      "Withstands forklift traffic and barrel handling",
    ],
  },
  {
    icon: Croissant,
    title: "Commercial Bakeries",
    id: "commercial-bakeries",
    description:
      "Commercial bakery floors endure a punishing combination of thermal stress from ovens, sugar and flour buildup, acidic dough conditioners, hot oil spills, and aggressive daily wash-downs that rapidly degrade standard concrete and conventional coatings. Our USDA-compliant urethane cement and slurry systems are built to handle these conditions, maintaining a seamless and sanitary surface that satisfies both FDA regulations and third-party audit requirements like SQF and BRC.",
    benefits: [
      "Handles thermal shock from ovens and wash-downs",
      "Prevents sugar, yeast & flour embedding",
      "SQF and BRC audit ready",
      "Sealed cove base at all wall junctions",
    ],
  },
  {
    icon: MilkOff,
    title: "Dairy Facilities",
    id: "dairy-facilities",
    description:
      "Dairy processing facilities operate under some of the most demanding flooring conditions in the food industry, with constant exposure to lactic acid, milk fats, hot CIP wash cycles, and aggressive sanitizers including peracetic acid and chlorinated alkaline solutions. Temperature extremes are a defining challenge in dairy environments — floors near pasteurizers and HTST units experience high heat, while adjacent cold-storage and packaging areas may sit near freezing.",
    benefits: [
      "Resists lactic acid, milk fats & peracetic acid",
      "Bridges freezer-to-pasteurizer thermal zones",
      "Anti-slip drainage profiles for wet environments",
      "Sealed cove base eliminates all harborage points",
    ],
  },
];

const recommendedSystems = [
  {
    title: "Urethane Cement",
    description: "The gold standard for food & beverage environments -- extreme thermal shock and chemical resistance.",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/services/urethane-cement",
  },
  {
    title: "Slurry Coat",
    description: "Aggregate-reinforced systems for heavy-traffic production areas requiring enhanced durability and texture.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/slurry",
  },
  {
    title: "Quartz Epoxy",
    description: "Quartz broadcast systems delivering superior slip resistance and abrasion protection for wet environments.",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/services/quartz",
  },
  {
    title: "Cove Base",
    description: "Integral cove base transitions that seal the wall-to-floor joint and eliminate bacterial harborage.",
    imageSrc: "/images/gallery/flake-2.jpg",
    href: "/services/cove-base",
  },
  {
    title: "Moisture Mitigation",
    description: "Vapor barrier systems that prevent moisture-driven failures under high-performance floor coatings.",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/services/moisture-mitigation",
  },
  {
    title: "Neat Epoxy",
    description: "Solid-color, seamless epoxy coatings for support areas, packaging rooms, and dry storage zones.",
    imageSrc: "/images/gallery/neat-2.jpg",
    href: "/services/neat",
  },
];

const relatedFacilities = [
  {
    title: "Commercial",
    description: "Restaurant kitchens, cafeterias & commercial food prep areas",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    title: "Industrial",
    description: "Warehouses & factories with food production zones",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    title: "Healthcare",
    description: "Hospital kitchens & dietary facilities requiring sanitation",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/facilities/healthcare-epoxy-flooring",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

export default function FoodBeverageEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Food & Beverage Epoxy Flooring"
        subtitle="USDA and FDA compliant flooring systems engineered for the extreme thermal, chemical, and sanitation demands of food and beverage production facilities across New England."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Food & Beverage" },
        ]}
        cta={[
          { label: "Get Free Quote", href: "/contact" },
          { label: "Call (978) 267-5448", href: "tel:+19782675448", variant: "outline" },
        ]}
      />

      {/* Quick Nav */}
      <section className="border-b border-border bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {applications.map((app) => (
              <a
                key={app.id}
                href={`#${app.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-slate-50 px-4 py-2 text-sm font-medium text-navy transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                <app.icon className="size-4" />
                {app.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Why It Matters
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Food & Beverage Epoxy Flooring Built for Safety & Compliance
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Food and beverage facilities face a unique convergence of challenges that no standard flooring system can survive. Floors must simultaneously resist aggressive chemicals, withstand thermal shock from hot wash-downs and freezer transitions, support heavy rolling loads from forklifts and pallet jacks, and provide a seamless hygienic surface that satisfies USDA, FDA, and third-party audit standards like SQF, BRC, and FSSC 22000.
              </p>
              <p>
                Ordinary concrete and conventional coatings fail rapidly in these conditions — acids etch the surface, thermal cycling causes delamination, and cracks create harborage points for bacteria and pests that jeopardize food safety and put your facility at risk during regulatory inspections. Every square foot of compromised flooring is a liability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Sections */}
      {applications.map((app, index) => (
        <section
          key={app.id}
          id={app.id}
          className={index % 2 === 0 ? "bg-slate-50 py-16 lg:py-20" : "py-16 lg:py-20"}
        >
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <app.icon className="size-5" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                  Epoxy Flooring for {app.title}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {app.description}
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {app.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 size-5 shrink-0 text-accent" />
                    <span className="text-sm font-medium text-navy">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Get a Quote for Your {app.title.slice(0, -1)}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Recommended Systems */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Solutions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Recommended Flooring Systems for Food & Beverage Facilities
            </h2>
            <p className="mt-4 text-base text-muted">
              We match the right coating system to your facility&apos;s specific chemical exposures, thermal demands, and regulatory requirements.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedSystems.map((system) => (
              <ServiceCard
                key={system.href}
                title={system.title}
                description={system.description}
                imageSrc={system.imageSrc}
                href={system.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Related Facilities */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Related Facilities
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Explore More Facility Types
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {relatedFacilities.map((facility) => (
              <ServiceCard
                key={facility.href}
                title={facility.title}
                description={facility.description}
                imageSrc={facility.imageSrc}
                href={facility.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Service Areas
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Food & Beverage Epoxy Flooring Across New England
            </h2>
            <p className="mt-4 text-base text-muted">
              Epoxy Designs LLC provides USDA and FDA compliant flooring installations for food and beverage facilities throughout the New England region.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {serviceAreas.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="flex items-center justify-center gap-2 rounded-xl border border-border bg-white p-4 text-center font-heading font-bold text-navy transition-all hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,113,206,0.15)]"
              >
                <MapPin className="size-4 text-primary" />
                {area.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Protect Your Facility with USDA & FDA Compliant Flooring"
        description="Contact us today for a free consultation and estimate on compliant flooring for your food or beverage production facility anywhere in New England."
      />
    </main>
  );
}
