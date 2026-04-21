import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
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
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Flooring in Massachusetts | Epoxy Designs, LLC",
  description:
    "Professional epoxy flooring in Massachusetts. Garage floor coatings, commercial epoxy, industrial floor systems in Boston, Worcester, Springfield & all of MA. Free estimates. (978) 267-5448",
  alternates: {
    canonical: "https://epoxydesigns.net/areas/epoxy-flooring-massachusetts",
  },
};

const cities = [
  "Abington", "Acton", "Amesbury", "Andover", "Arlington", "Attleboro", "Barnstable", "Beverly",
  "Billerica", "Boston", "Bourne", "Boxford", "Bridgewater", "Brockton", "Brookline", "Cambridge",
  "Chatham", "Chelmsford", "Chelsea", "Concord", "Danvers", "Dennis", "Dracut", "Eastham", "Easton",
  "Essex", "Everett", "Fall River", "Falmouth", "Fitchburg", "Foxborough", "Framingham", "Franklin",
  "Georgetown", "Gloucester", "Grafton", "Hamilton", "Hanover", "Harwich", "Haverhill", "Hingham",
  "Holliston", "Hopkinton", "Ipswich", "Lawrence", "Leominster", "Lexington", "Lowell", "Lynn",
  "Malden", "Mansfield", "Marblehead", "Marlborough", "Mashpee", "Medford", "Melrose", "Merrimac",
  "Methuen", "Middleborough", "Middleton", "Milford", "Nahant", "Natick", "Needham", "New Bedford",
  "Newburyport", "Newton", "North Andover", "North Reading", "Northampton", "Norwell", "Orleans",
  "Peabody", "Pittsfield", "Plymouth", "Provincetown", "Quincy", "Raynham", "Reading", "Revere",
  "Rockland", "Rockport", "Salem", "Salisbury", "Sandwich", "Saugus", "Shrewsbury", "Somerville",
  "Springfield", "Stoneham", "Stoughton", "Swampscott", "Taunton", "Topsfield", "Truro", "Wakefield",
  "Waltham", "Wareham", "Weymouth", "Wellfleet", "Wellesley", "Wenham", "Westford", "Whitman",
  "Winthrop", "Worcester", "Yarmouth",
];

const whyChoose = [
  {
    icon: Snowflake,
    title: "Freeze-Thaw Protection",
    description:
      "Massachusetts winters regularly push temperatures below 0°F, causing unprotected concrete to crack and spall. Epoxy coatings seal the surface and flex with temperature changes, preventing costly freeze-thaw damage to your floors.",
  },
  {
    icon: ShieldCheck,
    title: "Road Salt & Chemical Resistance",
    description:
      "De-icing chemicals and road salt tracked into garages and commercial entryways destroy bare concrete over time. Our epoxy systems create an impervious barrier that resists salt, calcium chloride, and automotive fluids.",
  },
  {
    icon: Droplets,
    title: "Moisture & Humidity Control",
    description:
      "Massachusetts' coastal humidity and heavy spring snowmelt create moisture vapor transmission issues in concrete slabs. Our systems include professional moisture testing and mitigation to ensure long-lasting adhesion.",
  },
  {
    icon: TrendingUp,
    title: "Increased Property Value",
    description:
      "A professionally coated garage or commercial floor adds real value to your Massachusetts property. Clean, bright, and durable floors make an immediate visual impact and signal quality to buyers and clients alike.",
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
    title: "Commercial Showrooms & Retail",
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
    title: "Warehouses & Distribution Centers",
    description:
      "Heavy-duty quartz and sand broadcast systems designed for forklift traffic, pallet jacks, and constant heavy loads. Slip-resistant textures keep your team safe on the job.",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    icon: Hospital,
    title: "Healthcare & Medical Facilities",
    description:
      "Seamless, sanitary neat and quartz epoxy systems that meet strict hygiene standards. Easy to clean and maintain, with no grout lines or seams where bacteria can hide.",
    href: "/facilities/healthcare-epoxy-flooring",
  },
  {
    icon: Wrench,
    title: "Auto Shops & Service Centers",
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
    question: "How much does epoxy flooring cost in Massachusetts?",
    answer:
      "Residential epoxy flooring in Massachusetts typically costs $4–$8 per square foot, while commercial and industrial projects range from $3–$10 per square foot depending on the system, surface condition, and project size. This includes surface preparation, materials, and professional installation. We provide free on-site estimates so you get an accurate quote for your specific project.",
  },
  {
    question: "How long does epoxy floor installation take in Massachusetts?",
    answer:
      "Most residential garage floors take 1–3 days to complete, depending on the system selected and concrete condition. Larger commercial projects vary by square footage and complexity. We work year-round in Massachusetts, including during winter months, using climate-controlled curing methods to ensure proper adhesion and finish quality regardless of the season.",
  },
  {
    question: "Is epoxy flooring good for Massachusetts winters?",
    answer:
      "Absolutely. Our epoxy and polyaspartic systems are specifically chosen for New England's freeze-thaw cycles, road salt exposure, and seasonal moisture changes. The seamless surface prevents salt and chemical damage to the underlying concrete and is extremely easy to clean — just sweep off the debris and mop as needed.",
  },
  {
    question: "Do you serve the Boston metro area?",
    answer:
      "Yes, we serve all of Greater Boston including Cambridge, Somerville, Brookline, Newton, Quincy, and all surrounding communities. Our service area covers the entire state of Massachusetts, from Worcester and Springfield to the North Shore, South Shore, Cape Cod, and western Massachusetts.",
  },
  {
    question: "What is the best epoxy system for a Massachusetts garage?",
    answer:
      "Flake epoxy is the most popular choice for Massachusetts garages — it hides minor imperfections, provides excellent slip resistance even when wet, and stands up to road salt, hot tires, and chemical spills. Metallic epoxy is increasingly popular among homeowners wanting a premium, showroom-quality look with unique depth and movement in the finish.",
  },
  {
    question: "Do you offer free estimates in Massachusetts?",
    answer:
      "Yes, every project starts with a free on-site consultation anywhere in Massachusetts. We evaluate your existing concrete condition, discuss your goals and preferred systems, and provide a detailed written estimate with no obligation. Call us at (978) 267-5448 or fill out our contact form to schedule yours.",
  },
];

export default function MassachusettsPage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring in Massachusetts"
        subtitle="Professional epoxy floor coating installation serving residential, commercial, and industrial clients throughout the state of Massachusetts. From Boston to the Berkshires, we deliver premium flooring systems built to last."
        backgroundImage="/images/gallery/massachusetts-banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Areas" },
          { label: "Massachusetts" },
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
              Massachusetts Epoxy Flooring
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Trusted Across the Commonwealth
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Epoxy Designs provides professional epoxy flooring installation throughout Massachusetts. From hotel metallic epoxy floors in Tyngsborough to dispensary epoxy floors in Lowell, dog daycare flake epoxy floors in North Andover, and school epoxy floors in Lexington — we deliver high-performance flooring systems for residential, commercial, and industrial clients across the Commonwealth.
              </p>
              <p>
                Massachusetts properties face unique challenges from the region&apos;s harsh winters, freeze-thaw cycles, road salt exposure, and seasonal humidity changes. Our coating systems are specifically selected and installed to withstand these conditions. We use commercial-grade epoxy, polyaspartic, and urethane cement products that resist chemicals, abrasion, moisture, and temperature extremes — ensuring your floor performs reliably year after year.
              </p>
              <p>
                From residential garages and basements to commercial showrooms, restaurants, healthcare facilities, and large-scale industrial warehouses, we serve every sector across Massachusetts. Our team handles complete project management including concrete evaluation, surface preparation with industrial diamond grinding, moisture testing, crack repair, and multi-coat system installation.
              </p>
              <p>
                Every project begins with a free on-site consultation where we assess your concrete, discuss your goals, and recommend the right system for your space and budget. Contact us today to schedule your consultation anywhere in Massachusetts.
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
              And all surrounding communities throughout Massachusetts.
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
              Why Massachusetts Properties Need Professional Epoxy Flooring
            </h2>
            <p className="mt-4 text-base text-muted">
              Massachusetts weather and road conditions put serious stress on concrete floors. Our professional-grade systems are specifically designed to handle everything the Commonwealth throws at them.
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
              Popular Applications in Massachusetts
            </h2>
            <p className="mt-4 text-base text-muted">
              We install epoxy flooring systems for every type of property across the Commonwealth. Here are the most common applications our Massachusetts customers choose.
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
              Flooring Systems Available in Massachusetts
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
              Frequently Asked Questions About Epoxy Flooring in Massachusetts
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
        title="Ready to Transform Your Massachusetts Property?"
        description="Contact us today for a free on-site consultation and estimate anywhere in Massachusetts."
      />
    </main>
  );
}
