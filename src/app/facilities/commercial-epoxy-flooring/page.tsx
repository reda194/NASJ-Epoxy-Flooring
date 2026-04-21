import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import {
  Store,
  Monitor,
  Car,
  Building2,
  GraduationCap,
  Baby,
  Scissors,
  UtensilsCrossed,
  ChefHat,
  CheckCircle,
  ArrowRight,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Epoxy Flooring | Retail, Restaurant & Office Floor Coatings | Epoxy Designs, LLC",
  description:
    "Commercial epoxy flooring for retail stores, restaurants, offices, schools, daycares, salons & auto dealerships. Durable, seamless floor coatings across New England. Free estimates!",
  alternates: {
    canonical: "https://epoxydesigns.net/facilities/commercial-epoxy-flooring",
  },
};

const applications = [
  {
    icon: Store,
    title: "Retail Stores",
    id: "retail-stores",
    description:
      "Retail flooring needs to make a strong first impression while enduring constant customer foot traffic, shopping carts, pallet jacks, and seasonal merchandise resets. Epoxy coatings deliver a polished, inviting surface that elevates the shopping experience and reinforces brand identity without the maintenance headaches of tile grout or vinyl seams.",
    benefits: [
      "High-gloss finishes that enhance merchandise displays",
      "Withstands heavy foot traffic and shopping carts",
      "Easy to clean and maintain daily",
      "Available in brand-matching colors",
    ],
  },
  {
    icon: Monitor,
    title: "Showrooms",
    id: "showrooms",
    description:
      "Showroom floors serve as the backdrop for every product on display. A high-gloss metallic or solid-color epoxy surface reflects overhead lighting to create a bright, open atmosphere that draws attention to vehicles, furniture, appliances, or tile samples rather than the floor itself. Showroom managers appreciate the minimal downtime our fast-cure systems offer, often allowing foot traffic within 24 hours of final topcoat application.",
    benefits: [
      "Mirror-like finishes that showcase products",
      "Impact resistant against furniture and displays",
      "Low maintenance professional appearance",
      "Customizable colors and effects",
    ],
  },
  {
    icon: Car,
    title: "Auto Dealerships",
    id: "auto-dealerships",
    description:
      "Auto dealership floors endure a punishing combination of vehicle weight, tire marks, oil drips, brake dust, and constant customer traffic. Epoxy coatings create a unified, professional surface that resists hot-tire pickup and chemical staining while reflecting showroom lighting off the vehicle finishes on display.",
    benefits: [
      "Chemical resistant to automotive fluids",
      "Handles vehicle weight and tire traffic",
      "Showroom-quality appearance throughout",
      "Resists hot tire pickup and staining",
    ],
  },
  {
    icon: Building2,
    title: "Office Spaces",
    id: "office-spaces",
    description:
      "Modern office design has moved away from wall-to-wall carpet toward hard-surface flooring that is easier to maintain, more hygienic, and better suited to rolling desk chairs. Epoxy floor coatings give office spaces a sleek, contemporary appearance while eliminating the allergens, staining, and wear patterns that plague traditional carpet tiles after just a few years of use.",
    benefits: [
      "Professional clean aesthetic",
      "Reduces dust and allergens vs carpet",
      "Quiet, comfortable underfoot",
      "Long-lasting with minimal maintenance",
    ],
  },
  {
    icon: GraduationCap,
    title: "Schools",
    id: "schools",
    description:
      "School hallways, cafeterias, gymnasiums, and common areas see thousands of footsteps every day. Epoxy coatings outperform VCT tile in longevity and maintenance demands, eliminating the need for annual stripping, waxing, and buffing cycles. Color options allow schools to incorporate team colors, wayfinding lines, and logo inlays directly into the floor.",
    benefits: [
      "Slip-resistant for student safety",
      "Withstands heavy daily foot traffic",
      "Chemical resistant for easy sanitation",
      "Durable enough for decades of use",
    ],
  },
  {
    icon: Baby,
    title: "Daycares",
    id: "daycares",
    description:
      "Daycare and childcare facilities face a unique combination of hygiene requirements and durability challenges. Between art projects, snack time spills, diaper-changing stations, and active play areas, the floor must be easy to disinfect frequently while remaining comfortable and safe for toddlers who spend much of their day crawling, sitting, and playing on the surface.",
    benefits: [
      "Non-toxic and low-VOC formulations available",
      "Seamless surface prevents germ harborage",
      "Soft-feel options available for play areas",
      "Easy to sanitize and maintain daily",
    ],
  },
  {
    icon: Scissors,
    title: "Salons & Barbershops",
    id: "salons-barbershops",
    description:
      "Hair salons, barbershops, and beauty studios need flooring that resists hair dye stains, chemical treatments, nail polish spills, and the constant rolling of styling chairs. Epoxy coatings provide a stain-proof, chemical-resistant floor that stays looking pristine despite daily exposure to acetone, developer, bleach, and permanent color solutions.",
    benefits: [
      "Chemical resistant to dyes and treatments",
      "Easy cleanup of hair, products & spills",
      "Decorative options that match your brand",
      "Comfortable for stylists standing all day",
    ],
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    id: "restaurants",
    description:
      "Restaurant flooring must simultaneously satisfy health department sanitation requirements, handle the chaos of a dinner rush, and present an inviting ambiance to diners. In front-of-house areas, neat and metallic epoxy finishes offer a refined look. Back-of-house areas demand slip-resistant textures and resistance to thermal shock from hot water wash-downs.",
    benefits: [
      "Slip-resistant for kitchen and dining safety",
      "Handles food, grease & cleaning chemicals",
      "Seamless surface meets health code requirements",
      "Easy daily maintenance between services",
    ],
  },
  {
    icon: ChefHat,
    title: "Commercial Kitchens",
    id: "commercial-kitchens",
    description:
      "Commercial kitchens operate under the most demanding conditions of any commercial environment. Floors are subjected to thermal shock from boiling water and steam cleaning, constant chemical exposure from degreasers and sanitizers, heavy rolling loads from equipment carts, and standing water that pools around floor drains throughout every shift.",
    benefits: [
      "Thermal shock resistant for steam cleaning",
      "Withstands caustic degreasers and sanitizers",
      "Non-slip aggregates for worker safety",
      "Cove base eliminates harborage points",
    ],
  },
];

const relatedFacilities = [
  {
    title: "Food & Beverage",
    description: "USDA & FDA compliant flooring for food production",
    imageSrc: "/images/gallery/neat-1.jpg",
    href: "/facilities/food-beverage-epoxy-flooring",
  },
  {
    title: "Industrial",
    description: "Warehouses, factories & distribution centers",
    imageSrc: "/images/gallery/quartz-1.jpg",
    href: "/facilities/industrial-epoxy-flooring",
  },
  {
    title: "Automotive",
    description: "Auto shops, service bays & detail centers",
    imageSrc: "/images/gallery/flake-1.jpg",
    href: "/facilities/automotive-epoxy-flooring",
  },
];

const serviceAreas = [
  { name: "Massachusetts", href: "/areas/epoxy-flooring-massachusetts" },
  { name: "New Hampshire", href: "/areas/epoxy-flooring-new-hampshire" },
  { name: "Rhode Island", href: "/areas/epoxy-flooring-rhode-island" },
  { name: "Maine", href: "/areas/epoxy-flooring-maine" },
  { name: "Connecticut", href: "/areas/epoxy-flooring-connecticut" },
];

export default function CommercialEpoxyFlooringPage() {
  return (
    <main>
      <PageHero
        title="Commercial Epoxy Flooring"
        subtitle="High-performance epoxy floor coatings engineered for retail stores, restaurants, offices, schools, and every commercial environment in between. Seamless, sanitary, and built to withstand heavy daily foot traffic across New England."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Facilities" },
          { label: "Commercial" },
        ]}
        cta={[
          { label: "Get Free Quote", href: "/contact" },
          { label: "Call (978) 267-5448", href: "tel:+19782675448", variant: "outline" },
        ]}
      />

      {/* Applications Quick Nav */}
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
              Commercial Epoxy Flooring Built for Performance & Appearance
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Commercial spaces demand flooring that can handle relentless foot traffic, rolling loads, and daily cleaning while maintaining a polished, professional appearance that reflects your brand. Standard flooring materials like carpet, VCT tile, and vinyl wear out quickly, trap dirt in seams and grout lines, and require expensive ongoing maintenance cycles that disrupt business operations.
              </p>
              <p>
                From flake epoxy systems that hide daily wear in retail environments to quartz broadcast coatings that deliver slip resistance in restaurants and kitchens, each commercial space has a coating system engineered to meet its specific demands. Every installation begins with professional diamond grinding to create the surface profile required for a lasting bond, followed by thorough moisture evaluation to prevent coating failures in New England&apos;s humid climate.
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
                  {app.title}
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
                  Get a Quote for Your {app.title === "Salons & Barbershops" ? "Salon" : app.title.replace(/s$/, "")}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Service Areas */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Our Coverage
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Commercial Epoxy Flooring Across New England
            </h2>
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

      {/* Related Facilities */}
      <section className="py-16 lg:py-20">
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

      {/* CTA */}
      <CTASection
        title="Ready to Upgrade Your Commercial Floor?"
        description="Contact us today for a free consultation and estimate on commercial epoxy flooring for your business."
      />
    </main>
  );
}
