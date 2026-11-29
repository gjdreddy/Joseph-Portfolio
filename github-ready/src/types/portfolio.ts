export type AssetKind = "image" | "video" | "document";

export interface AssetItem {
  id: string;
  filename: string;
  title: string;
  kind: AssetKind;
  section: "photos" | "videos" | "projects" | "documents";
  category: string;
  categoryLabel: string;
  src: string;
  thumbnail: string | null;
  extension: string;
  sizeBytes: number;
  modifiedAt: string;
  mtimeMs: number;
}

export interface AssetManifest {
  generatedAt: string;
  counts: {
    photos: number;
    videos: number;
    projects: number;
    documents: number;
  };
  categories: {
    photos: string[];
    videos: string[];
    projects: string[];
  };
  photos: AssetItem[];
  videos: AssetItem[];
  projects: AssetItem[];
  documents: AssetItem[];
}

export interface FeaturedProjectMeta {
  slug: string;
  matchKey?: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  thumbnail?: string;
  highlights?: string[];
  status?: string;
  link?: string;
}
