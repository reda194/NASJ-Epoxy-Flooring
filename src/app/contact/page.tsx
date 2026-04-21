"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Send,
  MessageSquare,
  ClipboardList,
  User,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";

const faqItems = [
  {
    question: "How soon can you start my project?",
    answer:
      "We typically schedule projects within 1-2 weeks of estimate approval. For urgent needs, we offer expedited scheduling when available.",
  },
  {
    question: "What is included in the free estimate?",
    answer:
      "Our free estimate includes an on-site inspection, moisture testing, detailed scope of work, material recommendations, and a written quote with no hidden fees.",
  },
  {
    question: "Do you offer financing options?",
    answer:
      "Yes! We partner with several financing companies to offer flexible payment plans. Ask about our 0% financing options for qualified buyers.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve all of New England including Massachusetts, New Hampshire, Rhode Island, Maine, and Connecticut. Contact us to confirm availability in your area.",
  },
];

type Step = 1 | 2 | 3;

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  contactMethod: string;
  bestTime: string;
  projectType: string;
  flooringSystem: string;
  squareFootage: string;
  timeline: string;
  message: string;
  referralSource: string;
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  contactMethod: "email",
  bestTime: "anytime",
  projectType: "",
  flooringSystem: "",
  squareFootage: "",
  timeline: "",
  message: "",
  referralSource: "",
};

const projectTypes = [
  "Garage",
  "Basement",
  "Commercial Space",
  "Industrial Facility",
  "Kitchen",
  "Bathroom",
  "Workshop",
  "Other",
];

const flooringSystems = [
  "Metallic Epoxy",
  "Flake Epoxy",
  "Quartz Epoxy",
  "Neat Epoxy",
  "Urethane Cement",
  "ESD Epoxy",
  "Slurry Coat",
  "Not Sure",
];

const referralSources = [
  "Google Search",
  "Social Media",
  "Referral",
  "Home Advisor / Angi",
  "Yelp",
  "Other",
];

export default function ContactPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep((prev) => (prev + 1) as Step);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => (prev - 1) as Step);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const stepInfo = [
    { num: 1, label: "Contact Info", icon: User },
    { num: 2, label: "Project Details", icon: ClipboardList },
    { num: 3, label: "Additional Info", icon: MessageSquare },
  ];

  return (
    <main>
      <PageHero
        title="Get Your Free Quote Today"
        subtitle="Ready to transform your space? Contact us for a free, no-obligation estimate. We'll get back to you as soon as possible."
        backgroundImage="/images/gallery/job-chateau-1.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      {/* Form + Sidebar */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                Request a Free Quote
              </h2>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-accent/30 bg-accent/5 p-8 text-center">
                  <CheckCircle className="mx-auto size-12 text-accent" />
                  <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                    Thank You!
                  </h3>
                  <p className="mt-2 text-muted">
                    Your request has been submitted. We&apos;ll get back to you as soon
                    as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8">
                  {/* Step Indicator */}
                  <div className="mb-8 flex items-center justify-between">
                    {stepInfo.map((step, idx) => (
                      <div key={step.num} className="flex items-center">
                        <div className="flex items-center gap-2">
                          <div
                            className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${
                              currentStep >= step.num
                                ? "bg-primary text-white"
                                : "bg-slate-200 text-muted"
                            }`}
                          >
                            {step.num}
                          </div>
                          <span
                            className={`hidden text-sm font-medium sm:inline ${
                              currentStep >= step.num
                                ? "text-navy"
                                : "text-muted"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                        {idx < stepInfo.length - 1 && (
                          <div
                            className={`mx-3 hidden h-0.5 w-12 sm:block lg:w-20 ${
                              currentStep > step.num
                                ? "bg-primary"
                                : "bg-slate-200"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Step 1: Contact Info */}
                  {currentStep === 1 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder="(555) 555-5555"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-navy">
                          Preferred Contact Method
                        </label>
                        <div className="flex gap-4">
                          {["email", "phone", "text"].map((method) => (
                            <label
                              key={method}
                              className="flex cursor-pointer items-center gap-2"
                            >
                              <input
                                type="radio"
                                name="contactMethod"
                                value={method}
                                checked={formData.contactMethod === method}
                                onChange={(e) =>
                                  updateField("contactMethod", e.target.value)
                                }
                                className="size-4 accent-primary"
                              />
                              <span className="text-sm capitalize text-muted">
                                {method}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="bestTime"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Best Time to Reach You
                        </label>
                        <select
                          id="bestTime"
                          value={formData.bestTime}
                          onChange={(e) => updateField("bestTime", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="morning">Morning (8am-12pm)</option>
                          <option value="afternoon">Afternoon (12pm-5pm)</option>
                          <option value="evening">Evening (5pm-8pm)</option>
                          <option value="anytime">Anytime</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Project Details */}
                  {currentStep === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="projectType"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Project Type
                        </label>
                        <select
                          id="projectType"
                          value={formData.projectType}
                          onChange={(e) => updateField("projectType", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="">Select project type...</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="flooringSystem"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Flooring System
                        </label>
                        <select
                          id="flooringSystem"
                          value={formData.flooringSystem}
                          onChange={(e) =>
                            updateField("flooringSystem", e.target.value)
                          }
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="">Select flooring system...</option>
                          {flooringSystems.map((system) => (
                            <option key={system} value={system}>
                              {system}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="squareFootage"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Approximate Square Footage
                        </label>
                        <input
                          id="squareFootage"
                          type="text"
                          value={formData.squareFootage}
                          onChange={(e) =>
                            updateField("squareFootage", e.target.value)
                          }
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder="e.g., 500 sq ft"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="timeline"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Desired Timeline
                        </label>
                        <input
                          id="timeline"
                          type="text"
                          value={formData.timeline}
                          onChange={(e) => updateField("timeline", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder="e.g., Within 2 weeks"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Additional Info */}
                  {currentStep === 3 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="message"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          Additional Details
                        </label>
                        <textarea
                          id="message"
                          rows={5}
                          value={formData.message}
                          onChange={(e) => updateField("message", e.target.value)}
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder="Tell us about your project, any specific requirements, or questions..."
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="referralSource"
                          className="mb-1.5 block text-sm font-medium text-navy"
                        >
                          How did you hear about us?
                        </label>
                        <select
                          id="referralSource"
                          value={formData.referralSource}
                          onChange={(e) =>
                            updateField("referralSource", e.target.value)
                          }
                          className="w-full rounded-lg border border-border px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="">Select...</option>
                          {referralSources.map((source) => (
                            <option key={source} value={source}>
                              {source}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="mt-8 flex items-center justify-between">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-slate-50"
                      >
                        <ChevronLeft className="size-4" />
                        Previous
                      </button>
                    ) : (
                      <div />
                    )}

                    {currentStep < 3 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
                      >
                        Next
                        <ChevronRight className="size-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
                      >
                        Submit
                        <Send className="size-4" />
                      </button>
                    )}
                  </div>

                  <p className="mt-4 text-xs text-muted">
                    By submitting this form, you agree to our privacy policy.
                    We&apos;ll never spam you or share your information.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Quick Contact
                </h3>
                <div className="mt-4 space-y-4">
                  <a
                    href="tel:+197****5448"
                    className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                  >
                    <Phone className="size-5 text-primary" />
                    <div>
                      <p className="font-semibold text-navy">(978) 267-5448</p>
                      <p>Call or Text</p>
                    </div>
                  </a>
                  <a
                    href="mailto:sales@epoxydesigns.net"
                    className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
                  >
                    <Mail className="size-5 text-primary" />
                    <div>
                      <p className="font-semibold text-navy">Email Us</p>
                      <p>sales@epoxydesigns.net</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Business Hours
                </h3>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Monday - Friday</span>
                    <span className="font-medium text-navy">
                      7:00 AM - 7:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Saturday</span>
                    <span className="font-medium text-navy">
                      9:00 AM - 10:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Sunday</span>
                    <span className="font-medium text-navy">
                      9:00 AM - 7:00 PM
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  For urgent matters, we&apos;re generally available by phone outside
                  of business hours. You&apos;re also welcome to send us a text anytime
                  — we&apos;ll get back to you as soon as possible.
                </p>
              </div>

              {/* Why Choose Us */}
              <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Why Choose Us?
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "Free, no-obligation quotes",
                    "Premium quality materials",
                    "Licensed & insured",
                    "15+ years of experience",
                    "100% satisfaction guarantee",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle className="mt-0.5 size-4 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              FAQ
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
              Common Questions
            </h2>
          </div>
          <div className="mt-10">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* Prefer to Talk */}
      <section className="bg-navy py-12">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-6">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Prefer to Talk?
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Give us a call — we&apos;re happy to answer any questions and walk you
            through the process.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:+197****5448"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-primary-dark hover:shadow-xl"
            >
              <Phone className="size-4" />
              Call (978) 267-5448
            </a>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white/50 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
