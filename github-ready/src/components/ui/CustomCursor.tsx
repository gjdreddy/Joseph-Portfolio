"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const isDesktopPointer = useMediaQuery("(pointer: fine) and (min-width: 1024px)");
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.45 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!isDesktopPointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, select");

      if (cursorTarget) {
        const mode = cursorTarget.getAttribute("data-cursor");
        setCursorLabel(mode ? mode.toUpperCase() : null);
        setIsHoveringInteractive(true);
      } else if (interactive) {
        setCursorLabel(null);
        setIsHoveringInteractive(true);
      } else {
        setCursorLabel(null);
        setIsHoveringInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [isDesktopPointer, reducedMotion, visible, mouseX, mouseY]);

  if (!isDesktopPointer || reducedMotion || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: cursorLabel ? 72 : isHoveringInteractive ? 46 : 30,
          height: cursorLabel ? 72 : isHoveringInteractive ? 46 : 30,
          borderColor: cursorLabel
            ? "rgba(139, 92, 246, 0.9)"
            : isHoveringInteractive
              ? "rgba(59, 130, 246, 0.85)"
              : "rgba(255, 255, 255, 0.4)",
          backgroundColor: cursorLabel
            ? "rgba(23, 27, 58, 0.8)"
            : isHoveringInteractive
              ? "rgba(59, 130, 246, 0.12)"
              : "transparent",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="flex items-center justify-center rounded-full border backdrop-blur-sm"
      >
        {cursorLabel ? (
          <span className="font-mono text-[10px] font-semibold tracking-widest text-white">
            {cursorLabel}
          </span>
        ) : (
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#3B82F6] transition-transform duration-150"
            style={{
              transform: isHoveringInteractive ? "scale(1.4)" : "scale(1)",
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
