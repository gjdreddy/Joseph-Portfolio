import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

type AssetKind = "image" | "video" | "document";

interface AssetItem {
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

interface AssetManifest {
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

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
  ".bmp",
  ".jfif",
  ".tif",
  ".tiff",
  ".ico",
]);

const VIDEO_EXTENSIONS = new Set([
  ".mp4",
  ".webm",
  ".mov",
  ".m4v",
  ".ogv",
  ".ogg",
  ".mkv",
  ".avi",
  ".3gp",
  ".wmv",
]);

const DOCUMENT_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
  ".xls",
  ".xlsx",
  ".txt",
]);

const THUMB_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const ASSETS_DIR = path.join(PUBLIC_DIR, "assets");
const THUMBNAILS_DIR = path.join(ASSETS_DIR, "thumbnails");
const OUTPUT_MANIFEST_PATH = path.join(ROOT_DIR, "src", "data", "asset-manifest.json");

function isFfmpegAvailable(): boolean {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function formatTitleFromFilename(filename: string): string {
  const parsed = path.parse(filename).name;
  return parsed
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function formatCategoryLabel(slug: string): string {
  const overrides: Record<string, string> = {
    "ai-videos": "AI Videos",
    "ai-projects": "AI Projects",
    "data-analytics": "Data Analytics",
    "web-development": "Web Development",
    general: "General",
  };
  if (overrides[slug.toLowerCase()]) {
    return overrides[slug.toLowerCase()];
  }
  return slug
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function toPublicUrl(absoluteFilePath: string): string {
  const rel = path.relative(PUBLIC_DIR, absoluteFilePath);
  return "/" + rel.split(path.sep).join("/");
}

function findMatchingThumbnail(
  filePath: string,
  baseName: string,
  category: string,
  section: string
): { url: string; matchedFilePath: string } | null {
  const fileDir = path.dirname(filePath);
  const candidateDirs = [
    fileDir,
    path.join(THUMBNAILS_DIR, section, category),
    path.join(THUMBNAILS_DIR, category),
    path.join(THUMBNAILS_DIR, "generated", category),
    THUMBNAILS_DIR,
  ];

  for (const dir of candidateDirs) {
    if (!fs.existsSync(dir)) continue;
    for (const ext of THUMB_EXTENSIONS) {
      const candidate = path.join(dir, `${baseName}${ext}`);
      const candidateUpper = path.join(dir, `${baseName}${ext.toUpperCase()}`);
      for (const checkPath of [candidate, candidateUpper]) {
        if (fs.existsSync(checkPath) && path.resolve(checkPath) !== path.resolve(filePath)) {
          return { url: toPublicUrl(checkPath), matchedFilePath: path.resolve(checkPath) };
        }
      }
    }
  }
  return null;
}

function tryGenerateVideoThumbnail(
  videoPath: string,
  baseName: string,
  category: string,
  hasFfmpeg: boolean
): string | null {
  if (!hasFfmpeg) return null;
  const outputDir = path.join(THUMBNAILS_DIR, "generated", category);
  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, `${baseName}.jpg`);

  if (fs.existsSync(outputPath)) {
    const videoStat = fs.statSync(videoPath);
    const thumbStat = fs.statSync(outputPath);
    if (thumbStat.mtimeMs >= videoStat.mtimeMs) {
      return toPublicUrl(outputPath);
    }
  }

  try {
    execFileSync(
      "ffmpeg",
      ["-y", "-ss", "00:00:01.000", "-i", videoPath, "-frames:v", "1", "-q:v", "3", outputPath],
      { stdio: "ignore" }
    );
    if (fs.existsSync(outputPath)) return toPublicUrl(outputPath);
  } catch {
    try {
      execFileSync(
        "ffmpeg",
        ["-y", "-i", videoPath, "-frames:v", "1", "-q:v", "3", outputPath],
        { stdio: "ignore" }
      );
      if (fs.existsSync(outputPath)) return toPublicUrl(outputPath);
    } catch {
      return null;
    }
  }
  return null;
}

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name === "README.md") continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function detectKind(ext: string): AssetKind | null {
  const lower = ext.toLowerCase();
  if (IMAGE_EXTENSIONS.has(lower)) return "image";
  if (VIDEO_EXTENSIONS.has(lower)) return "video";
  if (DOCUMENT_EXTENSIONS.has(lower)) return "document";
  return null;
}

function scanSection(
  section: AssetItem["section"],
  hasFfmpeg: boolean
): AssetItem[] {
  const sectionDir = path.join(ASSETS_DIR, section);
  if (!fs.existsSync(sectionDir)) return [];

  const filePaths = walkFiles(sectionDir);
  const pairedThumbPaths = new Set<string>();
  const items: AssetItem[] = [];

  // First pass: register videos so paired same-name thumbnails in the same folder aren't duplicated
  for (const filePath of filePaths) {
    const ext = path.extname(filePath);
    if (detectKind(ext) !== "video") continue;
    const relFromSection = path.relative(sectionDir, filePath);
    const segments = relFromSection.split(path.sep);
    const category = segments.length > 1 ? segments[0].toLowerCase() : "general";
    const baseName = path.parse(filePath).name;
    const matched = findMatchingThumbnail(filePath, baseName, category, section);
    if (matched && path.dirname(matched.matchedFilePath) === path.dirname(filePath)) {
      pairedThumbPaths.add(matched.matchedFilePath);
    }
  }

  for (const filePath of filePaths) {
    if (pairedThumbPaths.has(path.resolve(filePath))) {
      continue;
    }

    const ext = path.extname(filePath);
    const kind = detectKind(ext);
    if (!kind) {
      console.warn(
        `[assets:generate] Skipping unsupported file: ${path.relative(ROOT_DIR, filePath)}`
      );
      continue;
    }

    const relFromSection = path.relative(sectionDir, filePath);
    const segments = relFromSection.split(path.sep);
    const category = segments.length > 1 ? segments[0].toLowerCase() : "general";
    const filename = path.basename(filePath);
    const baseName = path.parse(filename).name;
    const stats = fs.statSync(filePath);
    const src = toPublicUrl(filePath);

    let thumbnail: string | null = null;
    if (kind === "image") {
      thumbnail = src;
    } else if (kind === "video") {
      const matched = findMatchingThumbnail(filePath, baseName, category, section);
      thumbnail =
        matched?.url ??
        tryGenerateVideoThumbnail(filePath, baseName, category, hasFfmpeg);
    }

    items.push({
      id: `${section}-${category}-${baseName}-${ext.replace(".", "")}`
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, "-"),
      filename,
      title: formatTitleFromFilename(filename),
      kind,
      section,
      category,
      categoryLabel: formatCategoryLabel(category),
      src,
      thumbnail,
      extension: ext.toLowerCase().replace(".", ""),
      sizeBytes: stats.size,
      modifiedAt: stats.mtime.toISOString(),
      mtimeMs: stats.mtimeMs,
    });
  }

  return items.sort((a, b) => b.mtimeMs - a.mtimeMs || a.filename.localeCompare(b.filename));
}

function scanRootAssets(hasFfmpeg: boolean): {
  rootPhotos: AssetItem[];
  rootVideos: AssetItem[];
  rootDocuments: AssetItem[];
} {
  const rootPhotos: AssetItem[] = [];
  const rootVideos: AssetItem[] = [];
  const rootDocuments: AssetItem[] = [];

  if (!fs.existsSync(ASSETS_DIR)) {
    return { rootPhotos, rootVideos, rootDocuments };
  }

  const entries = fs.readdirSync(ASSETS_DIR, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || entry.name.startsWith(".") || entry.name === "README.md") {
      continue;
    }
    const filePath = path.join(ASSETS_DIR, entry.name);
    const ext = path.extname(entry.name);
    const kind = detectKind(ext);
    if (!kind) continue;

    const baseName = path.parse(entry.name).name;
    const stats = fs.statSync(filePath);
    const src = toPublicUrl(filePath);

    if (kind === "image") {
      rootPhotos.push({
        id: `photos-general-${baseName}`.toLowerCase().replace(/[^a-z0-9-_]+/g, "-"),
        filename: entry.name,
        title: formatTitleFromFilename(entry.name),
        kind: "image",
        section: "photos",
        category: "general",
        categoryLabel: "General",
        src,
        thumbnail: src,
        extension: ext.toLowerCase().replace(".", ""),
        sizeBytes: stats.size,
        modifiedAt: stats.mtime.toISOString(),
        mtimeMs: stats.mtimeMs,
      });
    } else if (kind === "video") {
      const matched = findMatchingThumbnail(filePath, baseName, "general", "videos");
      rootVideos.push({
        id: `videos-general-${baseName}`.toLowerCase().replace(/[^a-z0-9-_]+/g, "-"),
        filename: entry.name,
        title: formatTitleFromFilename(entry.name),
        kind: "video",
        section: "videos",
        category: "general",
        categoryLabel: "General",
        src,
        thumbnail:
          matched?.url ??
          tryGenerateVideoThumbnail(filePath, baseName, "general", hasFfmpeg),
        extension: ext.toLowerCase().replace(".", ""),
        sizeBytes: stats.size,
        modifiedAt: stats.mtime.toISOString(),
        mtimeMs: stats.mtimeMs,
      });
    } else if (kind === "document") {
      rootDocuments.push({
        id: `documents-general-${baseName}`.toLowerCase().replace(/[^a-z0-9-_]+/g, "-"),
        filename: entry.name,
        title: formatTitleFromFilename(entry.name),
        kind: "document",
        section: "documents",
        category: "general",
        categoryLabel: "General",
        src,
        thumbnail: null,
        extension: ext.toLowerCase().replace(".", ""),
        sizeBytes: stats.size,
        modifiedAt: stats.mtime.toISOString(),
        mtimeMs: stats.mtimeMs,
      });
    }
  }

  return { rootPhotos, rootVideos, rootDocuments };
}

function collectCategories(sectionDirName: string, items: AssetItem[]): string[] {
  const set = new Set<string>();
  const sectionDir = path.join(ASSETS_DIR, sectionDirName);
  if (fs.existsSync(sectionDir)) {
    for (const entry of fs.readdirSync(sectionDir, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        set.add(entry.name.toLowerCase());
      }
    }
  }
  for (const item of items) {
    set.add(item.category);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

function main() {
  const hasFfmpeg = isFfmpegAvailable();

  const photosDirItems = scanSection("photos", hasFfmpeg).filter(
    (i) => i.kind === "image" || i.kind === "video"
  );
  const videosDirItems = scanSection("videos", hasFfmpeg).filter(
    (i) => i.kind === "video" || i.kind === "image"
  );
  const projects = scanSection("projects", hasFfmpeg).filter(
    (i) => i.kind === "image" || i.kind === "video"
  );
  const documentsDirItems = scanSection("documents", hasFfmpeg).filter(
    (i) => i.kind === "document"
  );

  const { rootPhotos, rootVideos, rootDocuments } = scanRootAssets(hasFfmpeg);

  const photos = [...photosDirItems, ...rootPhotos].sort(
    (a, b) => b.mtimeMs - a.mtimeMs || a.filename.localeCompare(b.filename)
  );
  const videos = [...videosDirItems, ...rootVideos].sort(
    (a, b) => b.mtimeMs - a.mtimeMs || a.filename.localeCompare(b.filename)
  );
  const documents = [...documentsDirItems, ...rootDocuments].sort(
    (a, b) => b.mtimeMs - a.mtimeMs || a.filename.localeCompare(b.filename)
  );

  const manifest: AssetManifest = {
    generatedAt: new Date().toISOString(),
    counts: {
      photos: photos.length,
      videos: videos.length,
      projects: projects.length,
      documents: documents.length,
    },
    categories: {
      photos: collectCategories("photos", photos),
      videos: collectCategories("videos", videos),
      projects: collectCategories("projects", projects),
    },
    photos,
    videos,
    projects,
    documents,
  };

  fs.mkdirSync(path.dirname(OUTPUT_MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");

  console.log(
    `[assets:generate] Manifest updated: ${photos.length} photos/media, ${videos.length} videos/media, ${projects.length} project assets, ${documents.length} documents.${
      hasFfmpeg
        ? " (ffmpeg thumbnail generation active)"
        : " (ffmpeg not found; using custom/video-frame previews)"
    }`
  );
}

main();
