"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function AnimatedOrb({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={cn("relative aspect-square w-full", className)}>
      <div
        aria-hidden="true"
        className="pulse-ring absolute inset-[18%] rounded-full border border-zinc-300"
      />
      <div
        aria-hidden="true"
        className="pulse-ring absolute inset-[8%] rounded-full border border-zinc-200"
        style={{ animationDelay: "1.1s" }}
      />
      <svg
        ref={ref}
        viewBox="0 0 400 400"
        className="float-y h-full w-full"
        role="img"
        aria-label="Abstract geometric mark"
      >
        <circle
          cx="200"
          cy="200"
          r="118"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className={cn("line-draw text-zinc-300", visible && "is-visible")}
          pathLength={1}
        />
        <circle
          cx="200"
          cy="200"
          r="72"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className={cn("line-draw text-zinc-400", visible && "is-visible")}
          style={{ transitionDelay: "180ms" }}
          pathLength={1}
        />
        <g className="origin-center orbit" style={{ transformOrigin: "200px 200px" }}>
          <circle cx="200" cy="82" r="4" fill="#0a0a0a" />
        </g>
        <circle cx="200" cy="200" r="6" fill="#0a0a0a" />
        <path
          d="M140 250 C170 210, 230 210, 260 250"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="1.5"
          className={cn("line-draw", visible && "is-visible")}
          style={{ transitionDelay: "320ms" }}
          pathLength={1}
        />
      </svg>
    </div>
  );
}
