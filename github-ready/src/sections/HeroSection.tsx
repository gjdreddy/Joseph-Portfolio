"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, UserCheck } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const { hero, identity } = profileConfig;
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#08090D] pt-24 pb-16 sm:pt-28">
      {/* Interactive 3D WebGL Background */}
      <HeroCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/75 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/85">
                {hero.eyebrow}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-lg font-medium tracking-wide text-[#3B82F6] sm:text-xl"
            >
              {hero.greetingPrefix}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-xl font-semibold tracking-tight brand-gradient-text sm:text-2xl lg:text-3xl"
            >
              {hero.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#featured-projects" variant="primary">
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton href="/about" variant="secondary">
                <UserCheck className="h-4 w-4 text-[#8B5CF6]" />
                <span>{hero.secondaryCta}</span>
              </MagneticButton>
            </motion.div>

            {/* Key Authentic Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4"
            >
              {hero.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Profile Visual Card floating over 3D field */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px]">
              {/* Ambient Backglow */}
              <div
                aria-hidden="true"
                className="animate-ambient-pulse absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#3B82F6]/30 via-[#8B5CF6]/25 to-transparent blur-2xl"
              />

              <div className="glass-dark relative overflow-hidden rounded-[1.75rem] p-3 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#171B3A]">
                  {!imgError ? (
                    <Image
                      src={identity.profileImage}
                      alt={identity.name}
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 360px"
                      onError={() => setImgError(true)}
                      className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#3B82F6_0%,#171B3A_55%,#08090D_100%)] p-8 text-center">
                      <span className="font-display text-5xl font-bold tracking-wider text-white">
                        {identity.monogram}
                      </span>
                      <span className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-white/70">
                        {identity.shortName}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090D]/95 via-[#08090D]/60 to-transparent p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#3B82F6]">
                      {identity.location}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-white">
                      {identity.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
