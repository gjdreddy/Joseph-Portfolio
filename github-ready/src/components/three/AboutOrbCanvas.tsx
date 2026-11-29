"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInViewViewport } from "@/hooks/useInViewViewport";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const AboutOrbScene = dynamic(() => import("./AboutOrbScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.28),rgba(139,92,246,0.12)_60%,transparent_75%)]" />
  ),
});

export function AboutOrbCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewViewport(containerRef);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useReducedMotion();

  if (isMobile) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-full border border-[#3B82F6]/30 bg-[radial-gradient(circle,rgba(59,130,246,0.24),rgba(23,27,58,0.8)_70%)]">
        <div className="h-24 w-24 rounded-full border border-[#8B5CF6]/40 bg-[#171B3A]/70 blur-[1px]" />
      </div>
    );
  }

  return (
    <div ref={containerRef} aria-hidden="true" className="h-full w-full">
      <AboutOrbScene reducedMotion={reducedMotion} inView={inView} />
    </div>
  );
}
