"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInViewViewport } from "@/hooks/useInViewViewport";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-[radial-gradient(circle_at_65%_45%,rgba(59,130,246,0.18),rgba(23,27,58,0.6)_45%,#08090D_85%)]" />
  ),
});

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewViewport(containerRef);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useReducedMotion();

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <HeroScene
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        inView={inView}
      />
      {/* Subtle readability gradient overlay on the left for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08090D]/90 via-[#08090D]/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08090D] to-transparent" />
    </div>
  );
}
