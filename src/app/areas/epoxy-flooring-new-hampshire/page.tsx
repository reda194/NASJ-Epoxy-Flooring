import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import {
  Snowflake,
  ShieldCheck,
  Droplets,
  TrendingUp,
  Clock,
  Sparkles,
  Car,
  Store,
  ChefHat,
  Warehouse,
  Wrench,
  Layers,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Flooring in New Hampshire | Epoxy Designs, LLC",
  description:
    "Professional epoxy flooring in New Hampshire. Garage floor coatings, commercial epoxy, industrial floor systems in Manchester, Nashua, Concord & all of NH. Free estimates. (978) 267-5448",
  alternates: {
    canonical: "https://epoxydesigns.net/areas/epoxy-flooring-new-hampshire",
  },
};

const cities = [
  "Amherst", "Atkinson", "Auburn", "Barrington", "Bedford", "Berlin", "Bow", "Brentwood",
  "Candia", "Canterbury", "Chester", "Chichester", "Claremont", "Concord", "Conway", "Deering",
  "Derry", "Dover", "Durham", "Epping", "Epsom", "Exeter", "Farmington", "Fitzwilliam",
  "Francestown", "Fremont", "Gilford", "Goffstown", "Gorham", "Greenland", "Hampstead", "Hampton",
  "Hanover", "Henniker", "Hillsborough", "Hinsdale", "Hooksett", "Hudson", "Jaffrey", "Keene",
  "Kingston", "Laconia", "Lebanon", "Lee", "Littleton", "Londonderry", "Madbury", "Manchester",
  "Meredith", "Merrimack", "Milford", "Milton", "Nashua", "New Castle", "New London", "Newington",
  "Newmarket", "Newport", "Newton", "North Conway", "Ossipee", "Pelham", "Pembroke", "Peterborough",
  "Plaistow", "Plymouth", "Portsmouth", "Raymond", "Rindge", "Rochester", "Rollinsford", "Rye",
  "Salem", "Sandown", "Somersworth", "Strafford", "Stratham", "Sunapee", "Swanzey", "Wakefield",
  "Weare", "Winchester", "Windham", "Wolfeboro",
];

const whyChoose = [
  {
    icon: Snowflake,
    title: "Extreme Winter Protection",
    description:
      "New Hampshire winters bring sub-zero temperatures, heavy snowfall, and ice. Epoxy coatings seal concrete against freeze-thaw cracking and prevent moisture from penetrating the slab, keeping your floors intact through the harshest months.",
  },
  {
    icon: ShieldCheck,
    title: "Road Salt & Mag Chloride Defense",
    description:
      "NH uses aggressive de-icing chemicals on roadways. Salt and magnesium chloride tracked into garages and commercial spaces eat away at bare concrete. Our epoxy systems create a chemical-resistant barrier that stands up to years of exposure.",
  },
  {
    icon: Droplets,
    title: "Moisture Vapor Control",
    description:
      "Spring thaw and high water tables across New Hampshire cause moisture vapor transmission through concrete slabs. Our installation process includes thorough moisture testing, and we apply vapor barrier systems when needed to ensure long-term adhesion.",
  },
  {
    icon: TrendingUp,
    title: "Increased Home Value",
    description:
      "The New Hampshire real estate market values finished garage and basement spaces. A professionally coated floor adds immediate visual appeal and functional value — a smart investment whether you plan to sell or stay.",
  },
  {
    icon: Clock,
    title: "Year-Round Durability",
    description:
      "From summer heat to winter ice, our commercial-grade epoxy and polyaspartic systems perform in any condition. With proper installation, these floors last 15 to 20 years with minimal maintenance.",
  },
  {
    icon: Sparkles,
    title: "Easy Snow Season Cleanup",
    description:
      "Seamless epoxy floors make winter cleanup simple. Road salt, sand, and slush wipe right off the non-porous surface without staining or damaging the coating. No more scrubbing embedded grime out of bare concrete.",
  },
];

const applications = [
  {
    icon: Car,
    title: "Residential Garages",
    description:
      "The most popular service in New Hampshire — flake and metallic epoxy systems that protect against road salt, hot tires, and everyday wear. Transform your garage into a clean, finished space.",
    href: "/facilities/residential-epoxy-flooring",
  },
  {
    icon: Store,
    title: "Commercial & Retail Spaces",
    description:
      "Durable, attractive flooring for showrooms, offices, and retail stores throughout NH. Our commercial systems handle heavy foot traffic while maintaining a professional appearance.",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    icon: ChefHat,
    title: "Restaurant & Brewery Floors",
    description:
      "Urethane cement and epoxy systems built for New Hampshire's thriving craft brewery and restaurant scene. Chemical-resistant, thermal shock-proof, and easy to sanitize.",
    href: "/facilities/food-beverage-epoxy-flooring",
  },
  {
    icon: Warehouse,
    title: "Warehouses & Manufacturing",
    description:
      "Heavy-duty industrial floor systems for warehouses and manufacturing facilities along the I-93 corridor and throughout the state. Built to withstand forklift traffic, impact, and chemical exposure.",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    icon: Wrench,
    title: "Auto Dealerships & Service Bays",
    description:
      "Chemical-resistant epoxy systems designed for auto dealerships, service bays, and repair shops. Resists oil, brake fluid, and transmission fluid while maintaining a showroom-quality finish.",
    href: "/facilities/automotive-epoxy-flooring",
  },
  {
    icon: Layers,
    title: "Basements & Rec Rooms",
    description:
      "Moisture-resistant coating systems ideal for finishing New Hampshire basements. Our vapor barrier and epoxy combinations prevent moisture issues while creating a beautiful, usable living space.",
    href: "/facilities/residential-epoxy-flooring",
  },
];

const flooringSystems = [
  { title: "Neat Epoxy", description: "Solid-color epoxy coating for a clean, uniform finish.", href: "/services/neat" },
  { title: "Flake Epoxy", description: "Decorative vinyl flake system — the most popular residential choice.", href: "/services/flake" },
  { title: "Quartz Epoxy", description: "Quartz aggregate broadcast for superior slip resistance and durability.", href: "/services/quartz" },
  { title: "Metallic Epoxy", description: "Stunning one-of-a-kind metallic finishes with high-gloss reflections.", href: "/services/metallic" },
  { title: "Sand Broadcast", description: "Industrial-grade textured surface for maximum slip resistance.", href: "/services/sand" },
  { title: "Sealed Concrete", description: "Protective sealing that preserves the natural concrete look.", href: "/services/concrete-coatings" },
  { title: "Floor Preparation", description: "Professional diamond grinding and surface profiling.", href: "/services/grinding" },
  { title: "Moisture Mitigation", description: "Vapor barrier systems to prevent coating failures.", href: "/services/moisture-mitigation" },
  { title: "Coating Removal", description: "Safe removal of existing epoxy, paint, or adhesive.", href: "/services/coating-removal" },
  { title: "Urethane Cement", description: "Extreme chemical and thermal resistance for commercial kitchens.", href: "/services/urethane-cement" },
  { title: "Cove Base", description: "Seamless wall-to-floor transitions for sanitary environments.", href: "/services/cove-base" },
  { title: "ESD Flooring", description: "Electrostatic dissipative flooring for electronics and data centers.", href: "/services/esd" },
];

const faqs = [
  {
    question: "How much does epoxy flooring cost in New Hampshire?",
    answer:
      "Typically $4 to $8 per square foot for residential garage floors and $3 to $10 per square foot for commercial projects, depending on the coating system and the condition of the existing concrete. This includes surface preparation, materials, and professional installation. We provide free on-site estimates so you get an accurate price for your specific project.",
  },
  {
    question: "How long does epoxy floor installation take?",
    answer:
      "Most residential garage floors take 1 to 3 days from start to finish. Commercial and industrial projects vary based on square footage, system complexity, and concrete condition. We work year-round, including through New Hampshire winters, using proper climate-controlled curing methods to ensure optimal results.",
  },
  {
    question: "Is epoxy flooring durable enough for New Hampshire winters?",
    answer:
      "Absolutely. Our commercial-grade epoxy and polyaspartic systems are specifically selected for New England's extreme conditions. They resist freeze-thaw cycles, road salt, magnesium chloride, hot tire pickup, and chemical spills. The seamless, non-porous surface prevents moisture infiltration that causes concrete spalling and damage.",
  },
  {
    question: "Do you serve southern New Hampshire and the Seacoast?",
    answer:
      "Yes, we serve all of New Hampshire. This includes southern NH (Manchester, Nashua, Salem, Derry), the Seacoast (Portsmouth, Hampton, Exeter, Dover), the Lakes Region (Laconia, Meredith, Wolfeboro, Gilford), the Monadnock Region (Keene, Peterborough, Jaffrey), and the Upper Valley (Lebanon, Hanover, Claremont). We travel statewide for projects of all sizes.",
  },
  {
    question: "What is the most popular garage floor coating in NH?",
    answer:
      "Flake epoxy is by far the most popular choice for New Hampshire garage floors. The decorative vinyl chips hide minor imperfections in the concrete, provide excellent traction (important when stepping out of your car in wet or snowy boots), and the seamless surface makes salt and sand cleanup effortless. We offer a wide range of flake colors and blends.",
  },
  {
    question: "Do you offer free estimates in New Hampshire?",
    answer:
      "Yes — every project starts with a free on-site consultation anywhere in New Hampshire. We assess your concrete condition, discuss your needs and budget, measure the space, and provide a detailed written estimate with no obligation. Call us at (978) 267-5448 or fill out our contact form to schedule yours.",
  },
];

export default function NewHampshirePage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring in New Hampshire"
        subtitle="Professional epoxy floor coating installation serving residential, commercial, and industrial clients throughout New Hampshire. From Manchester to the Lakes Region, we deliver premium flooring systems built for the Granite State."
        backgroundImage="/images/gallery/new-hampshire-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Areas" },
          { label: "New Hampshire" },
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
              New Hampshire Epoxy Flooring
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Built for the Granite State
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Epoxy Designs serves residential, commercial, and industrial clients across New Hampshire. From garage flake epoxy floors in Salem to veterinary clinic epoxy floors in Manchester, auto shop epoxy floors in Hudson, and salon metallic epoxy floors in Londonderry — we bring the same professional-grade equipment, materials, and expertise to every project across the state.
              </p>
              <p>
                New Hampshire&apos;s climate presents specific challenges for flooring systems. Harsh winters with heavy snowfall, ice, and road salt create demanding conditions for garage and warehouse floors. Freeze-thaw cycling can damage unprotected concrete, and moisture intrusion from snowmelt threatens coating adhesion. Our epoxy systems are specifically selected for their resistance to these conditions, and our installation process includes thorough moisture testing and mitigation when needed.
              </p>
              <p>
                From the commercial corridors of southern New Hampshire along the I-93 and Route 3 corridors to the manufacturing facilities and distribution centers throughout the state, we serve businesses of all sizes. Our commercial and industrial systems include high-build epoxy, quartz broadcast, sand broadcast, urethane cement, and specialty formulations designed for the most demanding environments.
              </p>
              <p>
                Every project starts with a free on-site consultation. We evaluate your concrete condition, perform professional surface preparation, discuss your performance requirements and aesthetic preferences, and recommend the right system for your space. Contact us today to schedule your consultation anywhere in New Hampshire.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cities We Serve */}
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
              And all surrounding communities throughout New Hampshire.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Built for New England
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Why New Hampshire Properties Need Professional Epoxy Flooring
            </h2>
            <p className="mt-4 text-base text-muted">
              The Granite State&apos;s climate demands flooring that performs under extreme conditions. Here&apos;s why epoxy is the smart choice for NH homes and businesses.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-white p-6">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Applications
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Popular Applications in New Hampshire
            </h2>
            <p className="mt-4 text-base text-muted">
              From residential garages in Manchester to brewery floors in Portsmouth, we install the right system for every space and industry.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((app) => (
              <div key={app.title} className="rounded-xl border border-border bg-white p-6">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <app.icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{app.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{app.description}</p>
                <Link
                  href={app.href}
                  className="mt-3 inline-flex items-center text-sm font-semibold text-primary hover:underline"
                >
                  Learn More
                </Link>
              </div>
            ))}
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
              Flooring Systems Available in New Hampshire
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

      {/* FAQ */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Common Questions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Epoxy Flooring FAQ for New Hampshire
            </h2>
          </div>
          <div className="mx-auto mt-12 max-w-3xl space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border bg-white p-6">
                <h3 className="font-heading text-base font-bold text-navy">{faq.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Transform Your New Hampshire Property?"
        description="Contact us today for a free on-site consultation and estimate anywhere in New Hampshire."
      />
    </main>
  );
}
