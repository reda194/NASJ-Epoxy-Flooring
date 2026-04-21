"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export function FAQAccordion({ items, className = "" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={`divide-y divide-border rounded-xl border border-border bg-white ${className}`}>
      {items.map((item, index) => (
        <FAQItemRow
          key={index}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
}

function FAQItemRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState("0px");

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setMaxHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setMaxHeight("0px");
    }
  }, [isOpen]);

  return (
    <div className="transition-colors">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-slate-50"
        aria-expanded={isOpen}
      >
        <span className="pr-4 font-heading text-base font-semibold text-navy sm:text-lg">
          {item.question}
        </span>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary">
          {isOpen ? (
            <Minus className="size-4" />
          ) : (
            <Plus className="size-4" />
          )}
        </span>
      </button>
      <div
        style={{ maxHeight, overflow: "hidden", transition: "max-height 0.3s ease-out" }}
      >
        <div ref={contentRef} className="px-6 pb-5">
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
