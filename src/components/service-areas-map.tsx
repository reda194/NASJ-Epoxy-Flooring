import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

interface ServiceArea {
  name: string;
  href: string;
  description: string;
}

const serviceAreas: ServiceArea[] = [
  {
    name: "Massachusetts",
    href: "/areas/massachusetts",
    description: "Full-service epoxy flooring across MA including Boston, Worcester, and Springfield.",
  },
  {
    name: "New Hampshire",
    href: "/areas/new-hampshire",
    description: "Residential and commercial epoxy installations throughout NH.",
  },
  {
    name: "Connecticut",
    href: "/areas/connecticut",
    description: "Premium epoxy coatings for homes and businesses in CT.",
  },
  {
    name: "Rhode Island",
    href: "/areas/rhode-island",
    description: "Expert epoxy flooring solutions across Rhode Island.",
  },
  {
    name: "Maine",
    href: "/areas/maine",
    description: "Durable epoxy floor coatings for all of Maine.",
  },
  {
    name: "Vermont",
    href: "/areas/vermont",
    description: "Quality epoxy installations serving Vermont homes and facilities.",
  },
];

export function ServiceAreasMap() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Proudly Serving New England
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted">
            We provide premium epoxy flooring solutions across six New England states.
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Map Image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <Image
                src="/images/new-england-map.png"
                alt="New England service area map"
                width={500}
                height={500}
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* State Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {serviceAreas.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="group rounded-xl border border-border bg-white p-5 transition-all hover:border-primary/40 hover:shadow-lg"
              >
                <div className="mb-2 flex items-center gap-2">
                  <MapPin className="size-5 text-primary" />
                  <h3 className="font-heading text-base font-bold text-navy transition-colors group-hover:text-primary">
                    {area.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
