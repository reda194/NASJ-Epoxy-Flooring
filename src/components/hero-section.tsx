"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setVideoLoaded(true);
      video.play().catch(() => {
        // Autoplay may be blocked
      });
    };

    video.addEventListener("canplay", handleCanPlay);
    return () => video.removeEventListener("canplay", handleCanPlay);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        poster="/images/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
          videoLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <source src="/videos/homepage-banner.mov" type="video/mp4" />
      </video>

      {/* Fallback image when video not loaded */}
      {!videoLoaded && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-poster.jpg')" }}
        />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-navy/65" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        {/* Google Reviews Badge */}
        <div className="animate-hero-pop mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span>Rated 5.0/5.0 on Google Reviews</span>
        </div>

        {/* Logo */}
        <div className="animate-hero-pop mb-6 flex justify-center" style={{ animationDelay: "0.1s" }}>
          <Image
            src="/images/logo-hero.png"
            alt="Epoxy Designs"
            width={280}
            height={80}
            className="h-16 w-auto sm:h-20"
            priority
          />
        </div>

        {/* Heading */}
        <h1 className="animate-hero-pop mb-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl" style={{ animationDelay: "0.2s" }}>
          Premium Epoxy Flooring — Residential, Commercial &amp; Industrial Coatings
        </h1>

        {/* Subtitle */}
        <p className="animate-hero-pop mx-auto mb-8 max-w-2xl text-lg text-slate-200 sm:text-xl" style={{ animationDelay: "0.3s" }}>
          Engineered for Performance. Designed to Impress. Built to Last.
        </p>

        {/* CTAs */}
        <div className="animate-hero-pop flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "0.4s" }}>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
          >
            Get Your Free Quote
          </Link>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-white hover:text-navy"
          >
            View Our Work
          </Link>
        </div>

        {/* FAQ link */}
        <div className="animate-hero-pop mt-6" style={{ animationDelay: "0.5s" }}>
          <Link
            href="/faq"
            className="text-sm text-slate-300 underline underline-offset-4 transition-colors hover:text-white"
          >
            FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
