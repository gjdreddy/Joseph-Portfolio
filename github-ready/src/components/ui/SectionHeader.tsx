"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  theme = "dark",
  align = "left",
  className,
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.22em]",
          isDark
            ? "border border-[#3B82F6]/30 bg-[#171B3A]/70 text-[#3B82F6]"
            : "border border-[#3B82F6]/25 bg-[#3B82F6]/8 text-[#3B82F6]"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
        {eyebrow}
      </div>

      <h2
        className={cn(
          "mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          isDark ? "text-white" : "text-[#08090D]"
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/70" : "text-[#171B3A]/75"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
