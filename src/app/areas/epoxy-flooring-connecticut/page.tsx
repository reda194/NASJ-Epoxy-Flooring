import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import {
  Snowflake,
  ShieldCheck,
  Droplets,
  TrendingUp,
  Sparkles,
  Clock,
  Car,
  Store,
  ChefHat,
  Warehouse,
  Hospital,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Flooring in Connecticut | Epoxy Designs, LLC",
  description:
    "Professional epoxy flooring in Connecticut. Garage floor coatings, commercial epoxy, industrial floor systems in Hartford, New Haven, Stamford & all of CT. Free estimates. (978) 267-5448",
  alternates: {
    canonical: "https://epoxydesigns.net/areas/epoxy-flooring-connecticut",
  },
};

const cities = [
  "Hartford", "New Haven", "Stamford", "Bridgeport", "Waterbury", "Norwalk", "Danbury", "New Britain",
  "Bristol", "Meriden", "Milford", "West Haven", "Middletown", "Shelton", "Torrington", "Norwich",
  "New London", "Groton", "Glastonbury", "Manchester", "Enfield", "Vernon", "Cheshire", "Southington",
  "Plainville", "Farmington", "Avon", "Simsbury", "Canton", "Bloomfield", "Windsor", "East Hartford",
  "South Windsor", "Wethersfield", "Rocky Hill", "Cromwell", "Berlin", "Newington", "West Hartford",
  "Hamden", "North Haven", "East Haven", "Guilford", "Madison", "Clinton", "Old Saybrook", "Essex",
  "Deep River", "Chester", "Haddam", "East Hampton", "Portland", "Durham", "Wallingford", "Prospect",
  "Beacon Falls", "Seymour", "Ansonia", "Derby", "Orange", "Woodbridge", "Bethany", "Branford",
  "North Branford", "Colchester", "Lebanon", "Windham", "Willimantic", "Mansfield", "Coventry",
  "Tolland", "Ellington", "Somers", "Stafford", "Thompson", "Putnam", "Killingly", "Plainfield",
  "Canterbury", "Brooklyn", "Sterling",
];

const whyChoose = [
  {
    icon: Snowflake,
    title: "Freeze-Thaw Protection",
    description:
      "Connecticut winters with repeated freeze-thaw cycles crack and spall unprotected concrete. Epoxy coatings seal the surface and flex with temperature changes, preventing costly damage to your floors throughout the harsh New England season.",
  },
  {
    icon: ShieldCheck,
    title: "Road Salt & Chemical Resistance",
    description:
      "De-icing chemicals tracked in from I-95, the Merritt Parkway, and local roads destroy bare concrete over time. Our epoxy systems create an impervious barrier that resists salt, calcium chloride, and automotive fluids year after year.",
  },
  {
    icon: Droplets,
    title: "Coastal Humidity Defense",
    description:
      "Connecticut's Long Island Sound proximity creates persistent humidity and moisture vapor transmission issues in concrete slabs. Our systems include professional moisture testing and mitigation to ensure long-lasting adhesion even in coastal communities.",
  },
  {
    icon: TrendingUp,
    title: "Increased Property Value",
    description:
      "A professionally coated garage or commercial floor adds real value to Connecticut's competitive real estate market. Clean, bright, and durable floors make an immediate visual impact and signal quality to buyers and clients alike.",
  },
  {
    icon: Sparkles,
    title: "Low Maintenance & Easy Cleaning",
    description:
      "Seamless epoxy floors resist stains, dust accumulation, and bacteria growth. Routine maintenance is as simple as sweeping and mopping — no more scrubbing oil stains or fighting concrete dust in your garage.",
  },
  {
    icon: Clock,
    title: "15+ Year Durability",
    description:
      "Our commercial-grade epoxy and polyaspartic systems are engineered to last 15–20 years with proper care. That's far beyond the 2–3 year lifespan of big-box DIY kits, making professional installation the better long-term investment.",
  },
];

const applications = [
  {
    icon: Car,
    title: "Residential Garages",
    description:
      "Our most popular service — flake and metallic epoxy systems that transform dull garage floors into showroom-quality surfaces. Resistant to hot tires, road salt, oil, and daily wear.",
    href: "/facilities/residential-epoxy-flooring",
  },
  {
    icon: Store,
    title: "Commercial & Retail",
    description:
      "High-gloss metallic or neat epoxy systems that create a premium first impression for your customers. Durable enough for heavy foot traffic while maintaining a polished appearance.",
    href: "/facilities/commercial-epoxy-flooring",
  },
  {
    icon: ChefHat,
    title: "Restaurant & Commercial Kitchens",
    description:
      "Urethane cement systems engineered for extreme heat, chemical exposure, and constant washdowns. USDA-approved and built to handle the demanding conditions of food service environments.",
    href: "/facilities/food-beverage-epoxy-flooring",
  },
  {
    icon: Warehouse,
    title: "Warehouses & Distribution",
    description:
      "Heavy-duty quartz and sand broadcast systems designed for forklift traffic, pallet jacks, and constant heavy loads. Slip-resistant textures keep your team safe on the job.",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    icon: Hospital,
    title: "Healthcare Facilities",
    description:
      "Seamless, sanitary neat and quartz epoxy systems that meet strict hygiene standards. Easy to clean and maintain, with no grout lines or seams where bacteria can hide.",
    href: "/facilities/healthcare-epoxy-flooring",
  },
  {
    icon: Wrench,
    title: "Auto Dealerships & Service Centers",
    description:
      "Chemical-resistant flake and quartz systems built to handle oil, brake fluid, transmission fluid, and tire marks. Easy to clean at the end of every workday.",
    href: "/facilities/automotive-epoxy-flooring",
  },
];

const flooringSystems = [
  { title: "Neat Epoxy", description: "Solid-color epoxy coating for a clean, uniform finish.", href: "/services/neat" },
  { title: "Flake Epoxy", description: "Decorative vinyl flake system — the most popular residential choice.", href: "/services/flake" },
  { title: "Quartz Epoxy", description: "Quartz aggregate broadcast for superior slip resistance and durability.", href: "/services/quartz" },
  { title: "Metallic Epoxy", description: "Stunning one-of-a-kind metallic finishes with high-gloss reflections.", href: "/services/metallic" },
  { title: "Urethane Cement", description: "Extreme chemical and thermal resistance for commercial kitchens.", href: "/services/urethane-cement" },
  { title: "Sealed Concrete", description: "Protective sealing that preserves the natural concrete look.", href: "/services/concrete-coatings" },
  { title: "Sand Broadcast", description: "Industrial-grade textured surface for maximum slip resistance.", href: "/services/sand" },
  { title: "Floor Preparation", description: "Professional diamond grinding and surface profiling.", href: "/services/grinding" },
  { title: "Moisture Mitigation", description: "Vapor barrier systems to prevent coating failures.", href: "/services/moisture-mitigation" },
  { title: "Coating Removal", description: "Safe removal of existing epoxy, paint, or adhesive.", href: "/services/coating-removal" },
  { title: "Cove Base", description: "Seamless wall-to-floor transitions for sanitary environments.", href: "/services/cove-base" },
  { title: "ESD Flooring", description: "Electrostatic dissipative flooring for electronics and data centers.", href: "/services/esd" },
];

const faqs = [
  {
    question: "How much does epoxy flooring cost in Connecticut?",
    answer:
      "Residential epoxy flooring in Connecticut typically costs $4–$8 per square foot, while commercial and industrial projects range from $3–$10 per square foot depending on the system, surface condition, and project size. This includes surface preparation, materials, and professional installation. We provide free on-site estimates so you get an accurate quote for your specific project.",
  },
  {
    question: "How long does epoxy floor installation take in Connecticut?",
    answer:
      "Most residential garage floors take 1–3 days to complete, depending on the system selected and concrete condition. Larger commercial projects vary by square footage and complexity. We work year-round in Connecticut, including during winter months, using climate-controlled curing methods to ensure proper adhesion and finish quality regardless of the season.",
  },
  {
    question: "Is epoxy flooring good for Connecticut winters?",
    answer:
      "Absolutely. Our epoxy and polyaspartic systems are specifically chosen for New England's freeze-thaw cycles, road salt exposure, and seasonal moisture changes. The seamless surface prevents salt and chemical damage to the underlying concrete and is extremely easy to clean — just sweep off the debris and mop as needed.",
  },
  {
    question: "Do you serve the Hartford and New Haven metro areas?",
    answer:
      "Yes, we serve all of Greater Hartford and Greater New Haven including West Hartford, East Hartford, Glastonbury, Manchester, Hamden, North Haven, and all surrounding communities. Our service area covers the entire state of Connecticut, including Fairfield County, the I-95 corridor, the shoreline, and the Quiet Corner.",
  },
  {
    question: "What is the best epoxy system for a Connecticut garage?",
    answer:
      "Flake epoxy is the most popular choice for Connecticut garages — it hides minor imperfections, provides excellent slip resistance even when wet, and stands up to road salt, hot tires, and chemical spills. Metallic epoxy is increasingly popular among homeowners wanting a premium, showroom-quality look with unique depth and movement in the finish.",
  },
  {
    question: "Do you offer free estimates in Connecticut?",
    answer:
      "Yes, every project starts with a free on-site consultation anywhere in Connecticut. We evaluate your existing concrete condition, discuss your goals and preferred systems, and provide a detailed written estimate with no obligation. Call us at (978) 267-5448 or fill out our contact form to schedule yours.",
  },
];

export default function ConnecticutPage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring in Connecticut"
        subtitle="Professional epoxy floor coating installation serving residential, commercial, and industrial clients throughout Connecticut. From Hartford to Stamford, we deliver premium flooring systems built for the Constitution State."
        backgroundImage="/images/gallery/connecticut-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Areas" },
          { label: "Connecticut" },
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
              Connecticut Epoxy Flooring
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Trusted Across the Constitution State
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Epoxy Designs provides professional epoxy flooring installation throughout Connecticut. Whether you are a homeowner in the Hartford metro area looking to upgrade your garage, a business owner along the I-95 corridor needing a durable showroom floor, or a property manager in Stamford or New Haven maintaining commercial spaces, we have the expertise and equipment to deliver a high-performance flooring system tailored to your needs.
              </p>
              <p>
                Connecticut properties face seasonal challenges from harsh New England winters, freeze-thaw cycles, road salt exposure, and fluctuating humidity levels that can take a serious toll on unprotected concrete. Our coating systems are specifically selected and installed to withstand these conditions. We use commercial-grade epoxy, polyaspartic, and urethane products that resist moisture infiltration, salt corrosion, chemical exposure, and temperature extremes, ensuring your floor performs reliably year after year.
              </p>
              <p>
                From residential garages and basements to commercial showrooms, restaurants, healthcare facilities, and industrial warehouses throughout the state, we serve every sector across Connecticut. Our team handles complete project management including concrete evaluation, surface preparation with industrial diamond grinding, moisture testing, crack repair, and multi-coat system installation.
              </p>
              <p>
                Every project begins with a free on-site consultation where we assess your concrete, discuss your goals, and recommend the right system for your space and budget. Contact us today to schedule your consultation anywhere in Connecticut.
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
              And all surrounding communities throughout Connecticut.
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
              Why Connecticut Properties Need Professional Epoxy Flooring
            </h2>
            <p className="mt-4 text-base text-muted">
              Connecticut weather and road conditions put serious stress on concrete floors. Our professional-grade systems are specifically designed to handle everything the Constitution State throws at them.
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
              Popular Applications in Connecticut
            </h2>
            <p className="mt-4 text-base text-muted">
              We install epoxy flooring systems for every type of property across the Constitution State.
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
                  View Details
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
              Flooring Systems Available in Connecticut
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
              Frequently Asked Questions About Epoxy Flooring in Connecticut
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
        title="Ready to Transform Your Connecticut Property?"
        description="Contact us today for a free on-site consultation and estimate anywhere in Connecticut."
      />
    </main>
  );
}
