"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Film,
  Layers,
  Sparkles,
  Terminal,
  Users,
  Workflow,
} from "lucide-react";
import { profileConfig, type ExpertiseItem } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

const ICON_MAP: Record<ExpertiseItem["icon"], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  film: Film,
  terminal: Terminal,
  barChart: BarChart3,
  layers: Layers,
  workflow: Workflow,
  code: Code2,
  users: Users,
};

export function ExpertiseSection() {
  return (
    <section className="relative bg-white py-24 text-[#08090D] sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Professional Expertise"
          subtitle="A multidisciplinary foundation bridging 19 years of enterprise delivery with Generative AI, visual production, and business intelligence."
          theme="light"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profileConfig.homeExpertise.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#171B3A]/10 bg-white p-6 shadow-[0_14px_45px_-24px_rgba(23,27,58,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3B82F6]/45 hover:shadow-[0_22px_55px_-20px_rgba(59,130,246,0.2)]"
              >
                {/* Top Accent Line */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] transition-transform duration-300 group-hover:scale-x-100" />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#171B3A] text-[#3B82F6] transition-colors duration-300 group-hover:bg-[#3B82F6] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#171B3A]/50">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#08090D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#171B3A]/72">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#171B3A]/8 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#171B3A]/[0.05] px-2.5 py-1 font-mono text-[10px] font-medium text-[#171B3A]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
