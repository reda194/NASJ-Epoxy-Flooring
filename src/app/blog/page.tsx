import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Epoxy Flooring Blog & Tips | Epoxy Designs, LLC",
  description:
    "Flooring tips and guides from New England's epoxy experts. Read our epoxy flooring blog for installation advice, cost guides & maintenance tips. Learn more!",
  alternates: {
    canonical: "https://epoxydesigns.net/blog",
  },
};

const categoryColors: Record<string, string> = {
  "Flooring Guide": "bg-blue-600 text-white",
  "Technical": "bg-purple-600 text-white",
  "New Hampshire": "bg-emerald-600 text-white",
  "Massachusetts": "bg-amber-600 text-white",
  "Maintenance": "bg-teal-600 text-white",
  "Residential": "bg-primary text-white",
  "Commercial": "bg-orange-600 text-white",
  "Education": "bg-indigo-600 text-white",
};

const featuredArticle = {
  slug: "epoxy-flooring-vs-traditional-flooring",
  image: "/images/blog/epoxy-vs-traditional.jpg",
  category: "Flooring Guide",
  readTime: "8 min read",
  title: "Epoxy Flooring vs. Traditional Flooring: Which Is Right for Your Space?",
  excerpt:
    "Compare epoxy flooring to tile, hardwood, and polished concrete. Learn which option offers the best durability, maintenance, and value for residential and commercial spaces.",
};

const articles = [
  {
    slug: "moisture-mitigation-epoxy-floors-new-england",
    image: "/images/blog/moisture-mitigation-ne.jpg",
    category: "Technical",
    readTime: "8 min read",
    title: "Do You Need Moisture Mitigation for Epoxy Floors in New England?",
    excerpt:
      "Learn why moisture mitigation is critical for epoxy flooring in New England. Understand moisture vapor transmission, testing methods, and when mitigation is required for your project.",
  },
  {
    slug: "best-commercial-epoxy-flooring-warehouses-nh",
    image: "/images/blog/warehouse-epoxy-nh.jpg",
    category: "New Hampshire",
    readTime: "9 min read",
    title: "Best Commercial Epoxy Flooring for Warehouses in NH",
    excerpt:
      "Discover the best commercial epoxy flooring systems for New Hampshire warehouses. Compare quartz, sand broadcast, slurry, and urethane cement for heavy-duty warehouse applications.",
  },
  {
    slug: "how-long-does-epoxy-flooring-last-massachusetts",
    image: "/images/blog/epoxy-lifespan-ma.jpg",
    category: "Massachusetts",
    readTime: "8 min read",
    title: "How Long Does Epoxy Flooring Last in Massachusetts?",
    excerpt:
      "Find out how long epoxy flooring lasts in Massachusetts homes and businesses. Learn how climate, traffic, and system selection affect the lifespan of your epoxy floor coating.",
  },
  {
    slug: "how-to-maintain-your-epoxy-floor",
    image: "/images/blog/epoxy-maintenance.jpg",
    category: "Maintenance",
    readTime: "6 min read",
    title: "How to Maintain Your Epoxy Floor: A Complete Care Guide",
    excerpt:
      "Learn the best practices for cleaning and maintaining epoxy floors. Keep your garage, commercial, or industrial epoxy coating looking new for years with these proven tips.",
  },
  {
    slug: "complete-guide-to-garage-epoxy-flooring",
    image: "/images/blog/garage-epoxy-guide.jpg",
    category: "Residential",
    readTime: "10 min read",
    title: "The Complete Guide to Garage Epoxy Flooring in New England",
    excerpt:
      "Everything you need to know about garage epoxy flooring in New England. Learn about systems, preparation, costs, and what to expect from a professional installation.",
  },
  {
    slug: "commercial-epoxy-flooring-business-guide",
    image: "/images/blog/commercial-epoxy.jpg",
    category: "Commercial",
    readTime: "9 min read",
    title: "Commercial Epoxy Flooring: What Every Business Owner Should Know",
    excerpt:
      "A comprehensive guide to commercial epoxy flooring. Learn how epoxy coatings protect your business investment, reduce maintenance costs, and create safer work environments.",
  },
  {
    slug: "types-of-epoxy-floor-coatings-explained",
    image: "/images/blog/types-of-epoxy.jpg",
    category: "Education",
    readTime: "11 min read",
    title: "Understanding the Different Types of Epoxy Floor Coatings",
    excerpt:
      "A detailed breakdown of every type of epoxy floor coating system. From neat epoxy to metallic, flake, quartz, and specialty systems — learn which is best for your project.",
  },
  {
    slug: "epoxy-floor-preparation-why-it-matters",
    image: "/images/blog/surface-prep.jpg",
    category: "Technical",
    readTime: "7 min read",
    title: "Why Surface Preparation Is the Most Important Step in Epoxy Flooring",
    excerpt:
      "Learn why proper concrete preparation is critical for epoxy floor performance. Understand diamond grinding, moisture testing, and why shortcuts lead to coating failure.",
  },
];

export default function BlogPage() {
  return (
    <main>
      <PageHero
        title="Epoxy Flooring Insights"
        subtitle="Expert guides, maintenance tips, and industry knowledge to help you make informed decisions about your flooring project."
        backgroundImage="/images/gallery/job-eric-garage-1.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      {/* Featured Article */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Featured Article
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[featuredArticle.category] ?? "bg-slate-600 text-white"}`}>
                  {featuredArticle.category}
                </span>
                <span className="flex items-center gap-1 text-sm text-muted">
                  <Clock className="size-3.5" />
                  {featuredArticle.readTime}
                </span>
              </div>
              <h2 className="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl">
                {featuredArticle.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {featuredArticle.excerpt}
              </p>
              <Link
                href={`/blog/${featuredArticle.slug}`}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-dark"
              >
                Read Full Article
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              All Articles
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Latest from Our Blog
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="group overflow-hidden rounded-xl border border-border bg-white transition-all hover:border-primary/40 hover:shadow-[0_0_20px_rgba(0,113,206,0.15)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[article.category] ?? "bg-slate-600 text-white"}`}>
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted">
                      <Clock className="size-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy group-hover:text-primary">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Read More
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Start Your Project?"
        description="Contact us today for a free consultation and estimate on your epoxy flooring project."
      />
    </main>
  );
}
