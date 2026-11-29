"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "light";
  className?: string;
  download?: string;
  external?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  download,
  external,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]";

  const variants = {
    primary:
      "bg-[#3B82F6] text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.6)] hover:bg-[#2563EB] hover:shadow-[0_14px_38px_-6px_rgba(139,92,246,0.55)]",
    secondary:
      "border border-white/20 bg-[#171B3A]/60 text-white backdrop-blur-md hover:border-[#8B5CF6]/70 hover:bg-[#171B3A]",
    ghost:
      "border border-[#171B3A]/15 bg-transparent text-[#08090D] hover:border-[#3B82F6] hover:text-[#3B82F6]",
    light:
      "bg-white text-[#08090D] shadow-[0_12px_30px_-8px_rgba(255,255,255,0.3)] hover:bg-[#3B82F6] hover:text-white",
  };

  const combined = cn(baseStyles, variants[variant], className);

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" : "transform 0.08s linear",
      }}
      className="inline-block"
    >
      {href ? (
        external || download ? (
          <a
            href={href}
            download={download}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={ariaLabel}
            className={combined}
          >
            {children}
          </a>
        ) : (
          <Link href={href} aria-label={ariaLabel} className={combined}>
            {children}
          </Link>
        )
      ) : (
        <button type={type} onClick={onClick} aria-label={ariaLabel} className={combined}>
          {children}
        </button>
      )}
    </div>
  );

  return inner;
}
