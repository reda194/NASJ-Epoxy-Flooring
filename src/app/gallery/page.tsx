"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { MapPin, Tag } from "lucide-react";

type Category = "All" | "Garage" | "Commercial" | "Residential";

interface Project {
  title: string;
  description: string;
  location: string;
  category: Exclude<Category, "All">;
  tags: string[];
  imageSrc: string;
}

const projects: Project[] = [
  {
    title: "Black & Silver Metallic Garage Floor in Chester, NH",
    description:
      "Black metallic epoxy with silver veining and hex lighting",
    location: "Chester, NH",
    category: "Garage",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-tony-garage.jpg",
  },
  {
    title: "Auto Shop Flake Epoxy Floor in Hudson, NH",
    description:
      "Full-broadcast flake epoxy for a high-traffic auto service facility with multiple rotary lifts. The seamless, chemical-resistant surface withstands daily exposure to oils, solvents, and heavy equipment while maintaining a clean, professional appearance.",
    location: "Hudson, NH",
    category: "Commercial",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-ne-auto-1.jpg",
  },
  {
    title: "Marble Metallic Epoxy Salon Floor in Londonderry, NH",
    description:
      "White marble-effect metallic epoxy installed during a full salon buildout. The high-gloss, reflective surface creates a luxurious, modern aesthetic while providing a seamless, easy-to-clean floor ideal for a high-traffic salon environment.",
    location: "Londonderry, NH",
    category: "Commercial",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-vinlie-1.png",
  },
  {
    title: "Flake Epoxy Garage Floor in Salem, NH",
    description:
      "Blue-grey flake epoxy in a custom garage with a painted black ceiling and premium lighting. The full-broadcast flake system creates a showroom-quality finish that complements the space and protects the concrete from tire marks, chemical spills, and daily wear.",
    location: "Salem, NH",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-devyn-garage.jpg",
  },
  {
    title: "Veterinary Clinic Neat Epoxy Floor in Manchester, NH",
    description:
      "Tan solid-color neat epoxy installed in a veterinary clinic lobby and hallway. The seamless, non-porous surface meets strict sanitation requirements, resists chemical cleaners, and provides a clean, professional appearance.",
    location: "Manchester, NH",
    category: "Commercial",
    tags: ["Neat Epoxy"],
    imageSrc: "/images/gallery/job-pet-clinic-1.png",
  },
  {
    title: "Metallic Marble Hotel Floor in Tyngsborough, MA",
    description:
      "White marble-effect metallic epoxy in a luxury hotel event space. The high-gloss reflective finish creates depth and movement, transforming the space with an elegant, marble-like appearance.",
    location: "Tyngsborough, MA",
    category: "Commercial",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-chateau-1.png",
  },
  {
    title: "Dispensary Metallic Epoxy Floor in Lowell, MA",
    description:
      "Grey marble metallic epoxy for a dispensary buildout in Lowell, MA. The seamless, high-gloss finish creates a modern, upscale environment while meeting commercial durability requirements.",
    location: "Lowell, MA",
    category: "Commercial",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-dispensary-1.png",
  },
  {
    title: "Silver Metallic Epoxy Basement in Providence, RI",
    description:
      "Dark silver metallic epoxy with dramatic swirl patterns",
    location: "Providence, RI",
    category: "Residential",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-basement-ri.png",
  },
  {
    title: "Blue Metallic Epoxy Floor in Methuen, MA",
    description:
      "Deep blue metallic epoxy with rich color movement",
    location: "Methuen, MA",
    category: "Residential",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-blue-metallic.png",
  },
  {
    title: "Metallic Marble Salon Floor in Salem, NH",
    description:
      "White marble metallic epoxy for a high-end salon space",
    location: "Salem, NH",
    category: "Commercial",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-salem-salon.png",
  },
  {
    title: "Workshop Flake Epoxy Floor in Derry, NH",
    description:
      "Grey flake epoxy in a pole barn workshop with car lift",
    location: "Derry, NH",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-simon-garage.jpg",
  },
  {
    title: "White Neat Epoxy Garage Floor in Salem, NH",
    description:
      "Clean white neat epoxy coating in a spacious multi-car garage",
    location: "Salem, NH",
    category: "Garage",
    tags: ["Neat Epoxy"],
    imageSrc: "/images/gallery/job-elie-garage.png",
  },
  {
    title: "Classic Grey Flake Garage Floor in Boxford, MA",
    description:
      "Full-broadcast grey flake system in a finished garage",
    location: "Boxford, MA",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-mark-garage.jpg",
  },
  {
    title: "Commercial Kitchen Flake Epoxy in Pelham, NH",
    description:
      "Flake epoxy in a commercial kitchen during construction",
    location: "Pelham, NH",
    category: "Commercial",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-lisa-pizza.jpg",
  },
  {
    title: "Two-Tone Blue Flake Garage Floor in Methuen, MA",
    description:
      "Blue and white flake blend with a bold, vibrant finish",
    location: "Methuen, MA",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-eric-garage-1.jpg",
  },
  {
    title: "Flake Epoxy Garage Floor With Red Walls in Methuen, MA",
    description:
      "Dark grey flake epoxy in a large garage with red accent walls",
    location: "Methuen, MA",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-eric-garage-2.jpg",
  },
  {
    title: "Flake Epoxy Garage Floor in Salem, NH",
    description:
      "Grey flake epoxy floor showcased with a BMW M3",
    location: "Salem, NH",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-garage-misc.jpg",
  },
  {
    title: "Full Broadcast Flake Garage Floor in Middleton, MA",
    description:
      "Grey full-broadcast flake system with clean garage door finish. The dense, uniform flake coverage provides excellent slip resistance and durability, while concealing minor concrete imperfections.",
    location: "Middleton, MA",
    category: "Garage",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-mark2-garage.jpg",
  },
  {
    title: "Dog Daycare Flake Epoxy Floor in North Andover, MA",
    description:
      "Dark flake epoxy for a pet care facility basement. The seamless, chemical-resistant surface handles daily cleaning, pet accidents, and heavy foot traffic while maintaining a clean, professional environment.",
    location: "North Andover, MA",
    category: "Commercial",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-dog-nanny-1.jpg",
  },
  {
    title: "Kitchen Floor Remodel in Lawrence, MA",
    description:
      "Complete kitchen floor transformation from bare plywood subfloor to a finished epoxy surface. This residential kitchen remodel showcases the dramatic difference professional floor preparation and epoxy installation makes.",
    location: "Lawrence, MA",
    category: "Residential",
    tags: ["Epoxy Flooring"],
    imageSrc: "/images/gallery/job-jared-kitchen-1.png",
  },
  {
    title: "Neat Epoxy Floor in Melrose, MA",
    description:
      "Grey solid-color neat epoxy applied after asbestos abatement",
    location: "Melrose, MA",
    category: "Residential",
    tags: ["Neat Epoxy"],
    imageSrc: "/images/gallery/job-asbestos-neat.png",
  },
  {
    title: "Metallic Epoxy Countertop in Tewksbury, MA",
    description:
      "Custom marble metallic epoxy applied to a bar countertop surface",
    location: "Tewksbury, MA",
    category: "Residential",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-countertop.png",
  },
  {
    title: "Pizza Restaurant Flake Epoxy Floor in Tewksbury, MA",
    description:
      "Dark flake epoxy in a commercial pizza kitchen with walk-in cooler",
    location: "Tewksbury, MA",
    category: "Commercial",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-lisa-pizza.jpg",
  },
  {
    title: "White Marble Metallic Basement Floor in Chester, NH",
    description:
      "White marble metallic epoxy in a residential basement",
    location: "Chester, NH",
    category: "Residential",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-tony-basement.png",
  },
  {
    title: "Black Metallic Epoxy Shed Floor in Chester, NH",
    description:
      "Black metallic epoxy with silver veining in a storage shed",
    location: "Chester, NH",
    category: "Residential",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-tony-shed.png",
  },
  {
    title: "Exterior Flake Epoxy Steps in Salem, NH",
    description:
      "Flake epoxy applied to exterior concrete entry steps",
    location: "Salem, NH",
    category: "Residential",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-simon-steps.png",
  },
  {
    title: "Metallic Marble Interior Steps in Andover, MA",
    description:
      "Grey metallic marble epoxy with white risers on interior entry steps",
    location: "Andover, MA",
    category: "Residential",
    tags: ["Metallic Epoxy"],
    imageSrc: "/images/gallery/job-tony-steps.jpg",
  },
  {
    title: "School Flake Epoxy Floor in Lexington, MA",
    description:
      "Full-broadcast flake epoxy installed in school classrooms. The durable, seamless surface withstands heavy foot traffic from students and staff while providing a clean, professional environment.",
    location: "Lexington, MA",
    category: "Commercial",
    tags: ["Flake Epoxy"],
    imageSrc: "/images/gallery/job-school-1.jpg",
  },
];

const categories: Category[] = ["All", "Garage", "Commercial", "Residential"];

function getCategoryCount(cat: Category): number {
  if (cat === "All") return projects.length;
  return projects.filter((p) => p.category === cat).length;
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main>
      <PageHero
        title="See Our Work"
        subtitle="Browse our completed projects across New England — from residential garages to commercial facilities and everything in between."
        backgroundImage="/images/gallery/job-dispensary-1.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />

      {/* Gallery Section */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          {/* Filter Tabs */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md"
                    : "bg-slate-100 text-navy hover:bg-slate-200"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-70">
                  ({getCategoryCount(cat)})
                </span>
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.imageSrc}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-heading text-base font-bold text-navy leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {project.description}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5 text-primary" />
                      {project.location}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-navy"
                      >
                        <Tag className="size-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready for Your Transformation?"
        description="Contact us today for a free consultation and estimate on your epoxy flooring project."
      />
    </main>
  );
}
