"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  Download,
  Film,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { formatCategoryName } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface VideoGalleryClientProps {
  videos: AssetItem[];
  categories: string[];
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function VideoCard({
  video,
  index,
  onSelect,
}: {
  video: AssetItem;
  index: number;
  onSelect: (video: AssetItem) => void;
}) {
  const previewRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const isImageAsset = video.kind === "image";

  const handleMouseEnter = () => {
    setHovered(true);
    if (!isImageAsset && previewRef.current) {
      previewRef.current.currentTime = 0;
      previewRef.current.play().catch(() => {
        // Ignore browser preview restrictions gracefully
      });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (!isImageAsset && previewRef.current) {
      previewRef.current.pause();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.35) }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]/65 shadow-xl transition-all duration-300 hover:border-[#3B82F6]/50"
    >
      <button
        type="button"
        data-cursor={isImageAsset ? "view" : "play"}
        onClick={() => onSelect(video)}
        className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-[radial-gradient(circle_at_35%_35%,rgba(59,130,246,0.22),#171B3A_65%,#08090D_100%)]">
          {isImageAsset ? (
            <Image
              src={video.src}
              alt={video.title}
              fill
              unoptimized
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <>
              {video.thumbnail && (
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={cn(
                    "z-10 object-cover transition-all duration-500",
                    hovered ? "opacity-0 scale-105" : "opacity-100 group-hover:scale-105"
                  )}
                />
              )}

              {/* Video Frame / Hover Preview */}
              <video
                ref={previewRef}
                src={`${video.src}#t=0.5`}
                muted
                loop
                playsInline
                preload="metadata"
                className={cn(
                  "absolute inset-0 z-[5] h-full w-full object-cover transition-all duration-500 group-hover:scale-105",
                  hovered || !video.thumbnail ? "opacity-100" : "opacity-0"
                )}
              />
            </>
          )}

          <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/20 to-transparent" />

          {/* Center Play Button for Videos */}
          {!isImageAsset && (
            <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#3B82F6]/85 text-white shadow-[0_0_32px_rgba(59,130,246,0.6)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </div>
          )}

          <span className="absolute top-3.5 left-3.5 z-30 rounded-full bg-[#08090D]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#3B82F6] backdrop-blur-md">
            {video.categoryLabel}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#3B82F6]">
            {video.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-white/50">
            {video.extension.toUpperCase()} • {video.filename}
          </p>
        </div>
      </button>
    </motion.article>
  );
}

export function VideoGalleryClient({
  videos,
  categories,
}: VideoGalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "name">("date");
  const [activeVideo, setActiveVideo] = useState<AssetItem | null>(null);

  const playerRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState(false);

  const filteredVideos = useMemo(() => {
    const base =
      activeCategory === "all"
        ? videos
        : videos.filter((v) => v.category === activeCategory);
    return [...base].sort((a, b) =>
      sortBy === "name" ? a.title.localeCompare(b.title) : b.mtimeMs - a.mtimeMs
    );
  }, [videos, activeCategory, sortBy]);

  useEffect(() => {
    if (!activeVideo) return;
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setPlaybackError(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
      if (e.key === " " && activeVideo.kind === "video") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  const togglePlay = () => {
    const el = playerRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = playerRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (playerRef.current) {
      playerRef.current.volume = val;
      playerRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const handleSeek = (val: number) => {
    setCurrentTime(val);
    if (playerRef.current) {
      playerRef.current.currentTime = val;
    }
  };

  const toggleFullscreen = () => {
    const container = playerContainerRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      container.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      {/* Category & Sort Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#171B3A]/55 p-4 backdrop-blur-xl sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Video Categories"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition-all",
              activeCategory === "all"
                ? "bg-[#3B82F6] text-white shadow-[0_6px_20px_-4px_rgba(59,130,246,0.6)]"
                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            All ({videos.length})
          </button>
          {categories.map((cat) => {
            const count = videos.filter((v) => v.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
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
          <span>Sort: {sortBy === "date" ? "Newest" : "Title (A-Z)"}</span>
        </button>
      </div>

      {/* Video / Media Grid */}
      {filteredVideos.length > 0 ? (
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video, idx) => (
            <VideoCard
              key={video.id}
              video={video}
              index={idx}
              onSelect={setActiveVideo}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-[#171B3A]/35 px-6 py-20 text-center">
          <Film className="h-12 w-12 text-[#8B5CF6]" />
          <h3 className="mt-4 font-display text-xl font-bold text-white">
            No videos found in this category
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/65">
            Drop MP4, WEBM, MOV, PNG, or JPG files directly into{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#3B82F6]">
              public/assets/videos/
            </code>{" "}
            or any category subfolder and they will appear automatically.
          </p>
        </div>
      )}

      {/* Fullscreen Custom HTML5 Video / Image Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08090D]/95 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              ref={playerContainerRef}
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#171B3A] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#3B82F6]">
                    {activeVideo.categoryLabel}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close media player"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/70 text-white transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {activeVideo.kind === "image" ? (
                <div className="relative flex aspect-video w-full items-center justify-center bg-[#08090D] p-4">
                  <Image
                    src={activeVideo.src}
                    alt={activeVideo.title}
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
              ) : (
                <>
                  {/* Native HTML5 Video Element */}
                  <div className="relative aspect-video w-full bg-[#08090D]">
                    {playbackError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                        <Film className="h-12 w-12 text-[#8B5CF6]" />
                        <p className="mt-4 font-display text-lg font-semibold text-white">
                          This video format ({activeVideo.extension.toUpperCase()}) is not natively playable in this browser.
                        </p>
                        <a
                          href={activeVideo.src}
                          download={activeVideo.filename}
                          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-5 py-2.5 text-xs font-semibold tracking-wider text-white hover:bg-[#2563EB]"
                        >
                          <Download className="h-4 w-4" />
                          <span>Download {activeVideo.filename}</span>
                        </a>
                      </div>
                    ) : (
                      <>
                        <video
                          ref={playerRef}
                          src={activeVideo.src}
                          poster={activeVideo.thumbnail ?? undefined}
                          playsInline
                          preload="metadata"
                          onClick={togglePlay}
                          onError={() => setPlaybackError(true)}
                          onTimeUpdate={() =>
                            setCurrentTime(playerRef.current?.currentTime ?? 0)
                          }
                          onLoadedMetadata={() => {
                            if (playerRef.current) {
                              setDuration(playerRef.current.duration || 0);
                              playerRef.current.volume = volume;
                            }
                          }}
                          onEnded={() => setIsPlaying(false)}
                          className="h-full w-full cursor-pointer object-contain"
                        />

                        {!isPlaying && (
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label="Play video"
                            className="absolute inset-0 flex items-center justify-center bg-[#08090D]/30 transition-opacity hover:bg-[#08090D]/15"
                          >
                            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-[#3B82F6] text-white shadow-[0_0_50px_rgba(59,130,246,0.75)] transition-transform hover:scale-105">
                              <Play className="ml-1 h-8 w-8 fill-current" />
                            </span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  {/* Custom Controls Bar */}
                  <div className="space-y-3 border-t border-white/10 bg-[#08090D]/90 px-5 py-4">
                    <input
                      type="range"
                      aria-label="Seek video timeline"
                      min={0}
                      max={duration || 100}
                      step={0.1}
                      value={currentTime}
                      onChange={(e) => handleSeek(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#3B82F6]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? "Pause" : "Play"}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3B82F6] text-white transition-colors hover:bg-[#2563EB]"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="ml-0.5 h-4 w-4 fill-current" />
                          )}
                        </button>

                        <span className="font-mono text-xs text-white/75">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? "Unmute" : "Mute"}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#3B82F6]"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4 text-[#8B5CF6]" />
                          ) : (
                            <Volume2 className="h-4 w-4" />
                          )}
                        </button>

                        <input
                          type="range"
                          aria-label="Volume"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={(e) => handleVolumeChange(Number(e.target.value))}
                          className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#8B5CF6]"
                        />

                        <button
                          type="button"
                          onClick={toggleFullscreen}
                          aria-label="Toggle fullscreen"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#3B82F6]"
                        >
                          <Maximize className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
