import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  description?: string;
}

export function CTASection({
  title = "Ready to Transform Your Space?",
  description = "Get a free consultation and quote from our epoxy flooring experts. We serve residential, commercial, and industrial clients across New England.",
}: CTASectionProps) {
  return (
    <section className="bg-primary-gradient py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center lg:px-6">
        <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-primary shadow-lg transition-all hover:bg-slate-50 hover:shadow-xl"
          >
            Get Free Quote
            <ArrowRight className="size-4" />
          </Link>
          <a
            href="tel:+19782675448"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/50 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
          >
            <Phone className="size-4" />
            Call (978) 267-5448
          </a>
        </div>
      </div>
    </section>
  );
}
