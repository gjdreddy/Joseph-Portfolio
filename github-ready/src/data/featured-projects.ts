import type { FeaturedProjectMeta } from "@/types/portfolio";

/**
 * Optional metadata enrichment for project assets detected in:
 * public/assets/projects/{ai-projects,data-analytics,web-development,other}
 *
 * When a new image or video is placed in public/assets/projects/<category>/,
 * it automatically appears on the website even without adding an entry here.
 * Adding an entry whose `matchKey` matches part of the filename (or slug)
 * enriches the card with custom descriptions, tech stacks, and highlights.
 */
export const featuredProjectMetadata: FeaturedProjectMeta[] = [
  {
    slug: "ai-survey-qa-assistant",
    matchKey: "ai-survey-qa",
    title: "AI-Assisted Survey Quality Workflow",
    category: "AI Projects",
    description:
      "Structured Generative AI verification pipeline designed to accelerate survey logic auditing, routing validation, and defect prevention across high-volume research deployments.",
    technologies: ["Google Gemini", "ChatGPT", "Prompt Engineering", "ConfirmIT"],
    highlights: [
      "Designed deterministic QA prompt templates for questionnaire logic review",
      "Reduced manual review friction while preserving >95% quality standards",
      "Built for repeatable offshore team adoption",
    ],
    status: "Workflow Concept & Implementation",
  },
  {
    slug: "operations-sla-powerbi-suite",
    matchKey: "powerbi-operations",
    title: "Operations & SLA Intelligence Dashboard",
    category: "Data Analytics",
    description:
      "Interactive Power BI and DAX analytics solution tracking project turnaround times (TAT), SLA adherence, QA defect ratios, and team workload capacity.",
    technologies: ["Power BI", "DAX", "Power Query", "Advanced Excel"],
    highlights: [
      "Unified multi-period productivity and quality reporting",
      "Automated data cleaning and transformation via Power Query",
      "Executive-ready KPI views for resource allocation",
    ],
    status: "Analytics Showcase",
  },
  {
    slug: "cinematic-ai-story-pipeline",
    matchKey: "cinematic-ai-studio",
    title: "Cinematic AI Video & Character Pipeline",
    category: "AI Projects",
    description:
      "End-to-end creative AI production system combining structured visual prompting, character consistency guides, and scene-by-scene AI video synthesis.",
    technologies: ["Google Flow", "Google AI Studio", "Character Design", "AI Video"],
    highlights: [
      "Consistent visual framing for mythological, commercial, and cinematic reels",
      "Modular prompt architecture for lighting, lens, and motion control",
    ],
    status: "Creative Studio Pipeline",
  },
  {
    slug: "interactive-3d-portfolio-engine",
    matchKey: "portfolio-architecture",
    title: "Zero-CMS 3D Portfolio & Asset Engine",
    category: "Web Development",
    description:
      "Next.js, Three.js, and filesystem-driven portfolio engine with build-time asset discovery, custom WebGL shaders, and fluid Lenis/GSAP choreography.",
    technologies: ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "Tailwind CSS"],
    highlights: [
      "Automatic build-time manifest generation from local asset folders",
      "Hardware-adaptive 3D rendering with reduced-motion support",
    ],
    status: "Live Architecture",
  },
];
