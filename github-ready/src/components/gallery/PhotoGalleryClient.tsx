"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { formatCategoryName } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface PhotoGalleryClientProps {
  photos: AssetItem[];
  categories: string[];
}

export function PhotoGalleryClient({
  photos,
  categories,
}: PhotoGalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "name">("date");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredPhotos = useMemo(() => {
    const base =
      activeCategory === "all"
        ? photos
        : photos.filter((p) => p.category === activeCategory);

    return [...base].sort((a, b) => {
      if (sortBy === "name") {
        return a.title.localeCompare(b.title);
      }
      return b.mtimeMs - a.mtimeMs;
    });
  }, [photos, activeCategory, sortBy]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setZoomed(false);
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const goNext = useCallback(() => {
    setZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const closeLightbox = useCallback(() => {
    setZoomed(false);
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      {/* Filter & Sort Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#171B3A]/55 p-4 backdrop-blur-xl sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Photo Categories"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setLightboxIndex(null);
            }}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all",
              activeCategory === "all"
                ? "bg-[#3B82F6] text-white shadow-[0_6px_20px_-4px_rgba(59,130,246,0.6)]"
                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            All ({photos.length})
          </button>
          {categories.map((cat) => {
            const count = photos.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-[0_6px_20px_-4px_rgba(139,92,246,0.55)]"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                {formatCategoryName(cat)} ({count})
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSortBy((prev) => (prev === "date" ? "name" : "date"))}
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-[#08090D]/70 px-4 py-2 font-mono text-xs text-white/80 transition-colors hover:border-[#3B82F6] sm:self-auto"
        >
          <ArrowUpDown className="h-3.5 w-3.5 text-[#3B82F6]" />
          <span>Sort: {sortBy === "date" ? "Newest" : "Filename (A-Z)"}</span>
        </button>
      </div>

      {/* Masonry Grid */}
      {filteredPhotos.length > 0 ? (
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.4) }}
              className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]/60 shadow-xl"
            >
              <button
                type="button"
                data-cursor={photo.kind === "video" ? "play" : "view"}
                onClick={() => {
                  setZoomed(false);
                  setLightboxIndex(index);
                }}
                className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <div className="relative w-full overflow-hidden">
                  {photo.kind === "video" ? (
                    <video
                      src={`${photo.src}#t=0.5`}
                      muted
                      playsInline
                      preload="metadata"
                      className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      width={1200}
                      height={900}
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#08090D]/60 text-white backdrop-blur-md">
                      {photo.kind === "video" ? (
                        <Play className="h-4 w-4 fill-current" />
                      ) : (
                        <Maximize2 className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3B82F6]">
                      {photo.categoryLabel}
                    </span>
                    <figcaption className="mt-1 font-display text-lg font-semibold text-white">
                      {photo.title}
                    </figcaption>
                  </div>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-[#171B3A]/35 px-6 py-20 text-center">
          <ImageIcon className="h-12 w-12 text-[#3B82F6]" />
          <h3 className="mt-4 font-display text-xl font-bold text-white">
            No images found in this category
          </h3>
          <p className="mt-2 max-w-md text-sm text-white/65">
            Drop JPG, PNG, WEBP, AVIF, GIF, or media files into{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#3B82F6]">
              public/assets/photos/
            </code>{" "}
            and they will appear automatically.
          </p>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#08090D]/95 p-4 backdrop-blur-2xl sm:p-6"
          >
            {/* Top Toolbar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#3B82F6]">
                  {activePhoto.categoryLabel} • {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  {activePhoto.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {activePhoto.kind === "image" && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? "Zoom out" : "Zoom in"}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/80 text-white transition-colors hover:border-[#3B82F6]"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/80 text-white transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Media Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-4 flex flex-1 items-center justify-center overflow-hidden"
            >
              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/75 text-white backdrop-blur-md transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              {activePhoto.kind === "video" ? (
                <video
                  src={activePhoto.src}
                  controls
                  playsInline
                  className="max-h-[75vh] w-auto rounded-2xl shadow-2xl"
                />
              ) : (
                <div
                  onClick={() => setZoomed((z) => !z)}
                  className={cn(
                    "relative flex max-h-[75vh] max-w-[90vw] items-center justify-center overflow-auto transition-transform duration-300",
                    zoomed ? "scale-125 cursor-zoom-out" : "cursor-zoom-in"
                  )}
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    width={1600}
                    height={1200}
                    unoptimized
                    className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl"
                  />
                </div>
              )}

              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/75 text-white backdrop-blur-md transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Footer Meta */}
            <div className="flex items-center justify-between text-xs text-white/50">
              <span className="font-mono">{activePhoto.filename}</span>
              <span className="hidden font-mono sm:inline">
                Use ← / → arrow keys to navigate • ESC to close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
