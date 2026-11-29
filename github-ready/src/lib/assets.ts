import rawManifest from "@/data/asset-manifest.json";
import { featuredProjectMetadata } from "@/data/featured-projects";
import type { AssetItem, AssetManifest, FeaturedProjectMeta } from "@/types/portfolio";

const manifest = rawManifest as AssetManifest;

export function getAssetManifest(): AssetManifest {
  return manifest;
}

export function getPhotos(): AssetItem[] {
  return manifest.photos;
}

export function getVideos(): AssetItem[] {
  return manifest.videos;
}

export function getProjectAssets(): AssetItem[] {
  return manifest.projects;
}

export function getDocuments(): AssetItem[] {
  return manifest.documents;
}

export function formatCategoryName(slug: string): string {
  const overrides: Record<string, string> = {
    "ai-videos": "AI Videos",
    "ai-projects": "AI Projects",
    "data-analytics": "Data Analytics",
    "web-development": "Web Development",
  };
  if (overrides[slug.toLowerCase()]) return overrides[slug.toLowerCase()];
  return slug
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export interface EnrichedProjectCard {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  description: string;
  technologies: string[];
  thumbnail: string | null;
  assetSrc: string | null;
  assetKind: "image" | "video" | "none";
  highlights: string[];
  status: string;
}

/**
 * Merges auto-detected assets from public/assets/projects/ with curated
 * metadata from src/data/featured-projects.ts so new project files appear
 * automatically while matched projects display rich technical descriptions.
 */
export function getFeaturedProjects(): EnrichedProjectCard[] {
  const projectAssets = getProjectAssets();
  const usedMetaSlugs = new Set<string>();
  const cards: EnrichedProjectCard[] = [];

  for (const asset of projectAssets) {
    const matchedMeta: FeaturedProjectMeta | undefined = featuredProjectMetadata.find(
      (meta) =>
        meta.matchKey &&
        asset.filename.toLowerCase().includes(meta.matchKey.toLowerCase())
    );

    if (matchedMeta) {
      usedMetaSlugs.add(matchedMeta.slug);
    }

    cards.push({
      id: asset.id,
      title: matchedMeta?.title ?? asset.title,
      category: matchedMeta?.category ?? asset.categoryLabel,
      categorySlug: asset.category,
      description:
        matchedMeta?.description ??
        `Local project showcase detected in ${asset.categoryLabel}. Add matching metadata in src/data/featured-projects.ts to customize this description.`,
      technologies: matchedMeta?.technologies ?? [asset.categoryLabel, asset.extension.toUpperCase()],
      thumbnail: asset.thumbnail ?? matchedMeta?.thumbnail ?? null,
      assetSrc: asset.src,
      assetKind: asset.kind === "video" ? "video" : "image",
      highlights: matchedMeta?.highlights ?? [
        `Automatically loaded from public/assets/projects/${asset.category}/`,
      ],
      status: matchedMeta?.status ?? "Featured Work",
    });
  }

  for (const meta of featuredProjectMetadata) {
    if (!usedMetaSlugs.has(meta.slug)) {
      cards.push({
        id: meta.slug,
        title: meta.title,
        category: meta.category,
        categorySlug: meta.category.toLowerCase().replace(/\s+/g, "-"),
        description: meta.description,
        technologies: meta.technologies,
        thumbnail: meta.thumbnail ?? null,
        assetSrc: meta.thumbnail ?? null,
        assetKind: meta.thumbnail ? "image" : "none",
        highlights: meta.highlights ?? [],
        status: meta.status ?? "Portfolio Highlight",
      });
    }
  }

  return cards;
}
