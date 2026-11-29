import type { Metadata } from "next";
import { getAssetManifest, getPhotos } from "@/lib/assets";
import { PhotoGalleryClient } from "@/components/gallery/PhotoGalleryClient";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Photos & Visual Art",
  description:
    "Curated photography, portraits, and AI visual artwork automatically loaded from local asset directories.",
};

export default function PhotosPage() {
  const manifest = getAssetManifest();
  const photos = getPhotos();

  return (
    <div className="min-h-screen bg-[#08090D] pt-32 text-white sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visual Gallery"
          title="Photography & AI Artwork"
          subtitle="Explore personal portraits, professional snapshots, field photography, and generative AI visual studies."
          theme="dark"
        />
      </div>

      <PhotoGalleryClient
        photos={photos}
        categories={manifest.categories.photos}
      />
    </div>
  );
}
