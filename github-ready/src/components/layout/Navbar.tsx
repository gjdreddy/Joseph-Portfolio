"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/10 bg-[#08090D]/92 py-3 backdrop-blur-xl shadow-[0_12px_40px_-15px_rgba(0,0,0,0.65)]"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo / Monogram */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-xl"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#171B3A]/90 font-display text-sm font-bold tracking-wider text-white transition-all duration-300 group-hover:border-[#3B82F6] group-hover:shadow-[0_0_24px_rgba(59,130,246,0.45)]">
              {profileConfig.identity.monogram}
            </span>
            <span className="hidden sm:flex flex-col">
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                {profileConfig.identity.shortName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                AI • Analytics • Studio
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-[#171B3A]/45 p-1.5 backdrop-blur-xl"
          >
            {navigationItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-5 py-2 text-xs font-semibold tracking-[0.14em] transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] shadow-[0_6px_22px_-4px_rgba(59,130,246,0.55)]"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Contact CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/about#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/45 bg-[#3B82F6]/15 px-4 py-2 text-xs font-semibold tracking-wider text-white transition-all duration-300 hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:shadow-[0_0_25px_rgba(59,130,246,0.45)]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#171B3A]/75 text-white transition-colors hover:border-[#3B82F6] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08090D]/95 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {navigationItems.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-2xl border px-5 py-4 transition-all",
                        isActive
                          ? "border-[#3B82F6]/60 bg-[#171B3A]/90 text-white"
                          : "border-white/10 bg-[#171B3A]/30 text-white/75 hover:border-white/25 hover:text-white"
                      )}
                    >
                      <div>
                        <p className="font-display text-lg font-bold tracking-wider">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-white/55">
                          {item.description}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#3B82F6]" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="rounded-2xl border border-white/10 bg-[#171B3A]/45 p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#3B82F6]">
                Direct Contact
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                {profileConfig.identity.email}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {profileConfig.identity.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
