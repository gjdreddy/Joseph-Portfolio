"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import type { EnrichedProjectCard } from "@/lib/assets";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";

interface FeaturedProjectsSectionProps {
  projects: EnrichedProjectCard[];
}

export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  const [selected, setSelected] = useState<EnrichedProjectCard | null>(null);

  return (
    <section
      id="featured-projects"
      className="relative bg-white py-24 text-[#08090D] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Featured Work"
            title="Selected Technical & AI Initiatives"
            subtitle="Projects automatically synchronized from the local projects directory alongside structured capability showcases."
            theme="light"
          />
          <p className="font-mono text-xs uppercase tracking-widest text-[#171B3A]/60">
            {projects.length} Featured {projects.length === 1 ? "Project" : "Projects"}
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <TiltCard
                dark={false}
                className="group h-full overflow-hidden rounded-3xl border border-[#171B3A]/10 bg-white shadow-[0_20px_60px_-24px_rgba(23,27,58,0.16)] transition-all duration-300 hover:border-[#3B82F6]/40 hover:shadow-[0_28px_70px_-20px_rgba(59,130,246,0.22)]"
              >
                {/* Media Preview */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171B3A]">
                  {project.thumbnail ? (
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.35),#171B3A_65%,#08090D_100%)] p-6 text-white">
                      <Layers className="h-10 w-10 text-[#3B82F6]" />
                      <span className="mt-3 font-mono text-xs uppercase tracking-widest text-white/70">
                        {project.category}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#08090D]/75 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col justify-between p-7 sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#08090D] transition-colors group-hover:text-[#3B82F6]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#171B3A]/75 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#171B3A]/10 bg-[#171B3A]/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-[#171B3A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#171B3A]/10 pt-5">
                    <span className="font-mono text-xs text-[#171B3A]/55">
                      {project.status}
                    </span>
                    <button
                      type="button"
                      data-cursor="view"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#08090D] px-4 py-2 text-xs font-semibold tracking-wider text-white transition-all hover:bg-[#3B82F6]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090D]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#171B3A] p-6 text-white shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/60 text-white transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-[#3B82F6]">
                {selected.category}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                {selected.title}
              </h3>

              {selected.thumbnail && (
                <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#08090D]">
                  <Image
                    src={selected.thumbnail}
                    alt={selected.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-white/80 sm:text-base">
                {selected.description}
              </p>

              {selected.highlights.length > 0 && (
                <div className="mt-6 space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#8B5CF6]">
                    Key Highlights
                  </p>
                  {selected.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-[#08090D]/60 px-3.5 py-1 font-mono text-xs text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
