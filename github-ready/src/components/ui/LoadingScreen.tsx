"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profileConfig } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function LoadingScreen() {
  const reducedMotion = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const seen = sessionStorage.getItem("portfolio_intro_seen");
    if (seen) return;

    setShow(true);
    const timer = window.setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("portfolio_intro_seen", "1");
    }, 680);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D]"
        >
          <div className="relative flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#3B82F6]/40 bg-[#171B3A]/80 shadow-[0_0_40px_rgba(59,130,246,0.35)]"
            >
              <span className="font-display text-xl font-bold tracking-wider text-white">
                {profileConfig.identity.monogram}
              </span>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 140 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="h-[2px] rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
