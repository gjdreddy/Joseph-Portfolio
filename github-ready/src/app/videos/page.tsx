import type { Metadata } from "next";
import { getAssetManifest, getVideos } from "@/lib/assets";
import { VideoGalleryClient } from "@/components/gallery/VideoGalleryClient";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Videos & AI Cinema",
  description:
    "AI video productions, cinematic reels, advertisements, mythology visualizations, and creative experiments.",
};

export default function VideosPage() {
  const manifest = getAssetManifest();
  const videos = getVideos();

  return (
    <div className="min-h-screen bg-[#08090D] pt-32 text-white sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI Film & Motion Studio"
          title="Cinematic AI Videos & Productions"
          subtitle="A dedicated screening room for AI-generated films, commercial concepts, mythological storytelling, and experimental visual motion."
          theme="dark"
        />
      </div>

      <VideoGalleryClient
        videos={videos}
        categories={manifest.categories.videos}
      />
    </div>
  );
}
