import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageHeroCTA {
  label: string;
  href: string;
  variant?: "primary" | "outline";
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  cta?: PageHeroCTA[];
}

export function PageHero({
  title,
  subtitle,
  backgroundImage = "/images/hero-poster.jpg",
  breadcrumbs,
  cta,
}: PageHeroProps) {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-navy py-20 sm:py-28 lg:py-36">
      {/* Background Image */}
      <Image
        src={backgroundImage}
        alt=""
        fill
        className="object-cover"
        priority
        aria-hidden="true"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-navy/75" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center lg:px-6">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center justify-center gap-1.5 text-sm text-slate-300">
              {breadcrumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5" />}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Title */}
        <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            {subtitle}
          </p>
        )}

        {/* CTAs */}
        {cta && cta.length > 0 && (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {cta.map((button) =>
              button.variant === "outline" ? (
                <Link
                  key={button.label}
                  href={button.href}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white hover:text-navy"
                >
                  {button.label}
                </Link>
              ) : (
                <Link
                  key={button.label}
                  href={button.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
                >
                  {button.label}
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
