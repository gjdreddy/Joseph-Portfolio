"use client";

import { motion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import { profileConfig } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ExperienceTimelineSection() {
  const { milestones } = profileConfig.about.careerJourney;

  return (
    <section className="relative overflow-hidden bg-[#171B3A] py-24 text-white sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#3B82F6]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Career Trajectory"
            title="Experience Highlights"
            subtitle="19 years of continuous progression from survey programming foundations to Associate Manager and AI-forward leadership."
            theme="dark"
          />
          <MagneticButton href="/about" variant="light">
            <span>Full Career &amp; Bio</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        <div className="relative mt-16">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-transparent md:left-1/2 md:-translate-x-px"
          />

          <div className="space-y-10">
            {milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.period + item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="relative grid gap-4 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-4 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#3B82F6] bg-[#08090D] shadow-[0_0_16px_rgba(59,130,246,0.85)] md:left-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                  </span>

                  <div
                    className={
                      isLeft
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-2"
                    }
                  >
                    <div className="rounded-2xl border border-white/10 bg-[#08090D]/65 p-6 backdrop-blur-md transition-colors hover:border-[#3B82F6]/45">
                      <div
                        className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#3B82F6] ${
                          isLeft ? "md:justify-end" : ""
                        }`}
                      >
                        <Briefcase className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        <span>{item.period}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-white/60">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/75">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
