"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Film, ImageIcon, Play } from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface CreativeShowcaseSectionProps {
  photos: AssetItem[];
  videos: AssetItem[];
}

export function CreativeShowcaseSection({
  photos,
  videos,
}: CreativeShowcaseSectionProps) {
  const featuredPhotos = photos.slice(0, 4);
  const featuredVideos = videos.slice(0, 2);

  return (
    <section className="relative overflow-hidden bg-[#08090D] py-24 text-white sm:py-32">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-96 w-96 rounded-full bg-[#8B5CF6]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-96 w-96 rounded-full bg-[#3B82F6]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Creative Studio"
            title="Visual Artistry & AI Cinema"
            subtitle="An asymmetric curation of AI visuals, photography, and cinematic video experiments automatically loaded from the local asset library."
            theme="dark"
          />
          <div className="flex flex-wrap gap-3">
            <MagneticButton href="/photos" variant="secondary">
              <ImageIcon className="h-4 w-4 text-[#3B82F6]" />
              <span>Photo Gallery</span>
            </MagneticButton>
            <MagneticButton href="/videos" variant="primary">
              <Film className="h-4 w-4" />
              <span>Video Reel</span>
            </MagneticButton>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Primary Wide Showcase Tile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            {featuredVideos[0] ? (
              <Link
                href="/videos"
                data-cursor="play"
                className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]"
              >
                {featuredVideos[0].thumbnail ? (
                  <Image
                    src={featuredVideos[0].thumbnail}
                    alt={featuredVideos[0].title}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : featuredVideos[0].kind === "image" ? (
                  <Image
                    src={featuredVideos[0].src}
                    alt={featuredVideos[0].title}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <video
                    src={`${featuredVideos[0].src}#t=0.5`}
                    muted
                    playsInline
                    preload="auto"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#3B82F6]/85 text-white shadow-[0_0_40px_rgba(59,130,246,0.65)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-6 w-6 fill-current" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#3B82F6]">
                    {featuredVideos[0].categoryLabel}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {featuredVideos[0].title}
                  </h3>
                </div>
              </Link>
            ) : featuredPhotos[0] ? (
              <Link
                href="/photos"
                data-cursor="view"
                className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]"
              >
                <Image
                  src={featuredPhotos[0].src}
                  alt={featuredPhotos[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#3B82F6]">
                    {featuredPhotos[0].categoryLabel}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {featuredPhotos[0].title}
                  </h3>
                </div>
              </Link>
            ) : (
              <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-[#171B3A]/40 p-8 text-center">
                <Film className="h-10 w-10 text-[#3B82F6]" />
                <p className="mt-3 font-display text-lg font-semibold">
                  Add videos to public/assets/videos/
                </p>
                <p className="mt-1 text-sm text-white/60">
                  Run npm run assets:generate to populate automatically.
                </p>
              </div>
            )}
          </motion.div>

          {/* Right Stacked Asymmetric Tiles */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {featuredPhotos.slice(0, 2).map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.1 * (idx + 1) }}
              >
                <Link
                  href="/photos"
                  data-cursor="view"
                  className="group relative block aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 38vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8B5CF6]">
                        {photo.categoryLabel}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                        {photo.title}
                      </h3>
                    </div>
                    <ArrowRight className="h-4 w-4 text-white/70 transition-transform group-hover:translate-x-1 group-hover:text-[#3B82F6]" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lower Strip */}
        {featuredPhotos.length > 2 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPhotos.slice(2, 4).map((photo, idx) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={idx === 0 ? "lg:col-span-2" : ""}
              >
                <Link
                  href="/photos"
                  data-cursor="view"
                  className="group relative block aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#3B82F6]">
                      {photo.categoryLabel}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                      {photo.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
