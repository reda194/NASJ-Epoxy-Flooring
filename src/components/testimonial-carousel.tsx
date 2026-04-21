"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

interface Testimonial {
  name: string;
  text: string;
  source?: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Michael T.",
    text: "Epoxy Designs transformed our garage into a showroom-quality space. The metallic epoxy finish is absolutely stunning, and the team was professional from start to finish. Highly recommend!",
    source: "Google Reviews",
  },
  {
    name: "Sarah K.",
    text: "We had our commercial kitchen floors done with urethane cement and couldn't be happier. The crew was knowledgeable, clean, and completed the job on time. Five stars all around!",
    source: "Google Reviews",
  },
  {
    name: "David R.",
    text: "From the initial consultation to the final walk-through, Epoxy Designs exceeded every expectation. Our warehouse floor looks incredible and holds up to heavy forklift traffic perfectly.",
    source: "Google Reviews",
  },
  {
    name: "Jennifer M.",
    text: "The flake epoxy in our basement is beautiful and completely waterproof. The team helped us choose the perfect color scheme and the installation was flawless. Best investment we've made!",
    source: "Google Reviews",
  },
];

export function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const testimonial = testimonials[current];

  return (
    <section className="bg-slate-50 py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center lg:px-6">
        {/* Google Reviews Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-sm">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm font-semibold text-foreground">
            5.0/5.0 Google Reviews
          </span>
        </div>

        <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          What Our Clients Say
        </h2>

        {/* Testimonial Content */}
        <div className="relative mt-10 min-h-[200px]">
          <div
            key={current}
            className="animate-fade-in-up"
          >
            <blockquote className="text-lg leading-relaxed text-foreground sm:text-xl">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="font-heading text-base font-bold text-navy">
                {testimonial.name}
              </p>
              {testimonial.source && (
                <p className="mt-1 text-sm text-muted">{testimonial.source}</p>
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-all hover:border-primary hover:text-primary"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="size-5" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-border hover:bg-muted"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-all hover:border-primary hover:text-primary"
            aria-label="Next testimonial"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        {/* Write a Review */}
        <div className="mt-8">
          <a
            href="https://g.page/r/epoxydesigns/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
          >
            Write a Review
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
