"use client";

import { useRef, useEffect, useState } from "react";
import { Award, Briefcase, Star, ThumbsUp } from "lucide-react";

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  {
    icon: <Award className="size-6 text-primary-light" />,
    value: 15,
    suffix: "+",
    label: "Years Experience",
  },
  {
    icon: <Briefcase className="size-6 text-primary-light" />,
    value: 500,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    icon: <Star className="size-6 text-primary-light" />,
    value: 5.0,
    suffix: "",
    label: "Customer Rating",
  },
  {
    icon: <ThumbsUp className="size-6 text-primary-light" />,
    value: 100,
    suffix: "%",
    label: "Satisfaction Guaranteed",
  },
];

function AnimatedCounter({
  value,
  suffix,
  isInView,
}: {
  value: number;
  suffix: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const startTime = Date.now();
    const isDecimal = value % 1 !== 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * value;

      setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="bg-navy-gradient/95 py-10 lg:py-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 lg:grid-cols-4 lg:gap-12 lg:px-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-white/10">
              {stat.icon}
            </div>
            <div className="font-heading text-3xl font-bold text-white lg:text-4xl">
              {isInView ? (
                <AnimatedCounter value={stat.value} suffix={stat.suffix} isInView />
              ) : (
                <span>0{stat.suffix}</span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
