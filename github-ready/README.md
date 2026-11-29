# Joseph Devender Reddy Gayam — Cinematic 3D Personal Portfolio

A premium, static/filesystem-driven Next.js personal portfolio featuring interactive Three.js / React Three Fiber 3D scenes, GSAP + Lenis smooth scrolling, Framer Motion choreography, and an automatic build-time asset discovery system.

---

## Brand & Architecture Highlights

- **Zero Database / Zero CMS**: All content is managed through local TypeScript config files (`src/data/`) and local files dropped into `public/assets/`.
- **Automatic Asset Detection**: Running `npm run assets:generate` (which also runs automatically before `dev` and `build`) scans `public/assets/` and compiles `src/data/asset-manifest.json`.
- **Brand Color System**:
  - Pure White: `#FFFFFF`
  - Royal Blue: `#3B82F6`
  - Hyacinth Blue: `#8B5CF6`
  - Blackberry Purple: `#171B3A`
  - Jet Black: `#08090D`
- **4 Core Pages**:
  - `/` — **HOME** (3D WebGL Shader Hero, Featured Projects, Creative Showcase, Expertise Grid, Experience Timeline, Call to Action)
  - `/photos` — **PHOTOS** (Masonry gallery, subfolder category filters, sorting, fullscreen lightbox with zoom & keyboard navigation)
  - `/videos` — **VIDEOS** (AI cinema screening room, subfolder categories, hover previews, custom HTML5 fullscreen video player)
  - `/about` — **ABOUT** (Full career journey, work experience, achievements, skills, tools table, education, certifications, vision, downloadable PDF resume, and contact details)

---

## Folder Structure

```text
my-portfolio/
├── public/
│   └── assets/
│       ├── photos/
│       │   ├── personal/
│       │   ├── professional/
│       │   ├── photography/
│       │   └── creative/
│       ├── videos/
│       │   ├── ai-videos/
│       │   ├── advertisements/
│       │   ├── cinematic/
│       │   ├── mythology/
│       │   └── experimental/
│       ├── thumbnails/
│       ├── projects/
│       │   ├── ai-projects/
│       │   ├── data-analytics/
│       │   ├── web-development/
│       │   └── other/
│       └── documents/
├── scripts/
│   └── generate-assets.ts
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── photos/page.tsx
│   │   ├── videos/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── data/
│   │   ├── asset-manifest.json
│   │   ├── featured-projects.ts
│   │   ├── navigation.ts
│   │   ├── profile.ts
│   │   └── social-links.ts
│   ├── hooks/
│   ├── lib/
│   ├── sections/
│   ├── styles/
│   └── types/
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Generate the local asset manifest (runs automatically on dev/build too)
npm run assets:generate

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build

```bash
# Automatically regenerates assets manifest and builds optimized Next.js output
npm run build

# Start production server
npm run start
```

---

## Adding New Images, Videos, and Projects (No Code Edits Required)

1. **Photos**: Drop `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.gif` files into any subfolder under `public/assets/photos/` (e.g., `photography/`, `creative/`, or create a new subfolder for a new category).
2. **Videos**: Drop `.mp4`, `.webm`, or `.mov` files into any subfolder under `public/assets/videos/` (e.g., `ai-videos/`, `cinematic/`, `mythology/`).
   - **Optional Thumbnails**: Place an image with the same base filename in `public/assets/thumbnails/` (or `public/assets/thumbnails/<category>/`). If `ffmpeg` is installed on your PATH, `npm run assets:generate` will also auto-extract thumbnails for videos without a custom thumbnail.
3. **Projects**: Drop project visuals into `public/assets/projects/<category>/`. Optionally enrich their descriptions and tech stacks in `src/data/featured-projects.ts` using `matchKey`.
4. **Resume PDF**: Replace `public/assets/documents/Joseph_Devender_Reddy_Gayam_Resume.pdf` with your latest PDF resume.
5. **Regenerate & Restart**: Run `npm run assets:generate` (or run `npm run dev` / `npm run build`). Filenames are automatically formatted into clean display titles.

---

## Updating Personal Information

All text, career milestones, skills, certifications, tools, social links, and contact details are centralized in:

- `src/data/profile.ts`
- `src/data/social-links.ts`
- `src/data/featured-projects.ts`
- `src/data/navigation.ts`
