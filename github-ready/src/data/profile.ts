/**
 * Centralized Portfolio Profile Configuration
 * -------------------------------------------
 * Edit this file to update any personal, professional, career, skill,
 * certification, or contact information across the entire website
 * without modifying any UI components.
 */

export interface ExpertiseItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  icon:
    | "sparkles"
    | "film"
    | "terminal"
    | "barChart"
    | "layers"
    | "workflow"
    | "code"
    | "users";
}

export interface CareerMilestone {
  period: string;
  title: string;
  organization: string;
  summary: string;
}

export interface WorkExperienceEntry {
  company: string;
  role: string;
  period: string;
  subtitle: string;
  responsibilities: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ToolCategory {
  category: string;
  technologies: string[];
}

export interface ProfileConfig {
  identity: {
    name: string;
    shortName: string;
    monogram: string;
    professionalTitle: string;
    location: string;
    email: string;
    phone: string;
    profileImage: string;
    resumeUrl: string;
    resumeFilename: string;
  };
  seo: {
    siteTitle: string;
    siteDescription: string;
    keywords: string[];
  };
  hero: {
    eyebrow: string;
    greetingPrefix: string;
    headline: string;
    tagline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: { label: string; value: string }[];
  };
  homeExpertise: ExpertiseItem[];
  cta: {
    headline: string;
    subtext: string;
    buttonLabel: string;
  };
  about: {
    aboutMe: {
      heading: string;
      paragraphs: string[];
    };
    professionalSummary: {
      heading: string;
      summary: string;
    };
    careerJourney: {
      heading: string;
      milestones: CareerMilestone[];
    };
    workExperience: {
      heading: string;
      entries: WorkExperienceEntry[];
    };
    achievements: {
      heading: string;
      items: string[];
      globalBrands: string[];
    };
    skillGroups: {
      technical: SkillGroup;
      aiCreative: SkillGroup;
      dataAnalytics: SkillGroup;
      leadership: SkillGroup;
    };
    education: {
      heading: string;
      items: { degree: string; field?: string; note?: string }[];
    };
    certifications: {
      heading: string;
      items: { title: string; issuer?: string; note?: string }[];
    };
    toolsAndTechnologies: {
      heading: string;
      rows: ToolCategory[];
    };
    visionAndGoals: {
      heading: string;
      vision: string;
      goal: string;
    };
  };
}

export const profileConfig: ProfileConfig = {
  identity: {
    name: "Joseph Devender Reddy Gayam",
    shortName: "Joseph D. R. Gayam",
    monogram: "JDR",
    professionalTitle:
      "Technology Leader | Generative AI & Automation Specialist | Data Analytics & AI Video Creator",
    location: "Hyderabad, Telangana, India",
    email: "g.j.d.reddy@gmail.com",
    phone: "+91 9642153053",
    profileImage: "/assets/photos/professional/joseph-executive-portrait.png",
    resumeUrl: "/assets/documents/Joseph_Devender_Reddy_Gayam_Resume.pdf",
    resumeFilename: "Joseph_Devender_Reddy_Gayam_Resume.pdf",
  },
  seo: {
    siteTitle:
      "Joseph Devender Reddy Gayam | Technology, AI Automation & Creative Portfolio",
    siteDescription:
      "Personal portfolio of Joseph Devender Reddy Gayam — 19 years of technology leadership, survey engineering, QA excellence, Generative AI, AI video production, and data analytics.",
    keywords: [
      "Joseph Devender Reddy Gayam",
      "Generative AI",
      "AI Video Production",
      "Prompt Engineering",
      "Data Analytics",
      "Power BI",
      "Survey Programming",
      "Technology Leadership",
      "Hyderabad",
    ],
  },
  hero: {
    eyebrow: "AI • AUTOMATION • ANALYTICS • CREATIVE DIRECTION",
    greetingPrefix: "Hello, I'm",
    headline: "Joseph Devender Reddy Gayam",
    tagline: "Technology. Intelligence. Creativity.",
    description:
      "Building innovative digital experiences through AI, automation, analytics, and creative technology.",
    primaryCta: "Explore My Work",
    secondaryCta: "About Me",
    highlights: [
      { label: "Industry Experience", value: "19 Years" },
      { label: "Team Leadership", value: "10 Years" },
      { label: "Projects Delivered", value: "1,000+" },
      { label: "Quality Benchmark", value: "95%+" },
    ],
  },
  homeExpertise: [
    {
      id: "ai-genai",
      title: "AI & Generative AI",
      category: "Intelligence",
      summary:
        "Designing AI-assisted workflows, quality verification pipelines, and practical Generative AI applications using ChatGPT, Gemini, and Google AI Studio.",
      tags: ["ChatGPT", "Google Gemini", "Google AI Studio", "AI Workflows"],
      icon: "sparkles",
    },
    {
      id: "ai-video",
      title: "AI Video Production",
      category: "Creative Studio",
      summary:
        "Producing cinematic AI short films, mythological concepts, brand commercials, character consistency, and visual storytelling.",
      tags: ["Google Flow", "Cinematic AI", "Character Design", "Storytelling"],
      icon: "film",
    },
    {
      id: "prompt-eng",
      title: "Prompt Engineering",
      category: "Precision",
      summary:
        "Structuring multi-step prompts, persona systems, and deterministic verification criteria for enterprise QA and creative generation.",
      tags: ["Structured Prompting", "System Design", "QA Automation"],
      icon: "terminal",
    },
    {
      id: "data-analytics",
      title: "Data Analytics",
      category: "Insights",
      summary:
        "Transforming raw operational and survey datasets into structured analytical models, clean metrics, and decision-ready business insights.",
      tags: ["Data Cleaning", "Transformation", "Python (NumPy/Pandas)"],
      icon: "barChart",
    },
    {
      id: "power-bi",
      title: "Power BI",
      category: "Visualization",
      summary:
        "Building interactive Power BI executive dashboards, DAX measures, and Power Query pipelines for SLA, quality, and delivery tracking.",
      tags: ["Power BI", "DAX", "Power Query", "KPI Dashboards"],
      icon: "layers",
    },
    {
      id: "excel-automation",
      title: "Excel & Automation",
      category: "Operations",
      summary:
        "Developing advanced Excel reporting models, automated tracking templates, and repeatable operational workflows.",
      tags: ["Advanced Excel", "Power Query", "Process Optimization"],
      icon: "workflow",
    },
    {
      id: "web-tech",
      title: "Web Technologies",
      category: "Engineering",
      summary:
        "19 years of deep web survey logic, HTML, JavaScript, C++, Python fundamentals, and modern interactive web platforms.",
      tags: ["HTML", "JavaScript", "Python", "C++", "ConfirmIT"],
      icon: "code",
    },
    {
      id: "leadership-pm",
      title: "Team Leadership & Project Management",
      category: "Delivery",
      summary:
        "10 years leading high-performing offshore teams, resource planning, SLA/TAT governance, and global client delivery.",
      tags: ["10-Member Teams", "1,000+ Projects", "SLA & TAT", "Global Clients"],
      icon: "users",
    },
  ],
  cta: {
    headline: "Have an idea? Let's create something extraordinary.",
    subtext:
      "Open to impactful collaborations and leadership opportunities across AI Automation, Generative AI, Data Analytics, and Creative AI Production.",
    buttonLabel: "Start a Conversation",
  },
  about: {
    aboutMe: {
      heading: "ABOUT ME",
      paragraphs: [
        "I'm Joseph Devender Reddy Gayam, a technology professional with 19 years of experience in online survey programming, quality assurance, data analytics, and team management. I'm passionate about technology, AI innovation, automation, and creative problem-solving.",
        "Across nearly two decades of delivering mission-critical research technology projects for global enterprise brands, I have combined technical rigor with operational leadership—and today I channel that foundation into Generative AI, AI-assisted automation, data analytics, and cinematic AI storytelling.",
      ],
    },
    professionalSummary: {
      heading: "Professional Summary",
      summary:
        "Technology and operations professional with 19 years of industry experience, including 10 years in team leadership and management. Experienced in survey programming, quality assurance, process optimization, data analytics, and AI-assisted workflows.",
    },
    careerJourney: {
      heading: "Career Journey",
      milestones: [
        {
          period: "June 2007",
          title: "Started Professional Journey",
          organization: "MarketTools Pvt. Ltd.",
          summary:
            "Started my professional journey in June 2007 at MarketTools Pvt. Ltd., building foundational expertise in online survey programming and quality engineering.",
        },
        {
          period: "Organizational Evolution",
          title: "Macromill & MetrixLab Transitions",
          organization: "Macromill / MetrixLab",
          summary:
            "Continued through organizational transitions involving Macromill and MetrixLab, expanding global delivery standards and cross-functional technical execution.",
        },
        {
          period: "Leadership Progression",
          title: "Technical Specialist to Team Leadership",
          organization: "MetrixLab (Toluna)",
          summary:
            "Progressed from technical and operational roles into team leadership, mentoring engineers, optimizing QA frameworks, and managing client delivery.",
        },
        {
          period: "July 2025",
          title: "Promoted to Associate Manager",
          organization: "MetrixLab (Toluna)",
          summary:
            "Promoted to Associate Manager in July 2025, overseeing multi-project operations, resource strategy, and AI-assisted quality checking initiatives.",
        },
        {
          period: "August 2026",
          title: "Next Chapter: AI, Automation & Analytics",
          organization: "Independent Innovation & Leadership",
          summary:
            "Resigned in August 2026 to explore new opportunities in AI, automation, and analytics.",
        },
      ],
    },
    workExperience: {
      heading: "Work Experience",
      entries: [
        {
          company: "MetrixLab (Toluna)",
          role: "Associate Manager",
          period: "June 2007 – August 2026",
          subtitle: "Continuous organizational journey (Promoted to Associate Manager in July 2025)",
          responsibilities: [
            "Managed online survey programming and QA operations.",
            "Led teams of up to 10 members.",
            "Delivered and supervised 1,000+ survey projects.",
            "Managed project requirements, resource planning, timelines, and quality.",
            "Worked with international clients and offshore project management teams.",
            "Implemented AI-assisted survey quality-checking workflows.",
          ],
        },
      ],
    },
    achievements: {
      heading: "Professional Achievements",
      items: [
        "19 years of continuous industry experience.",
        "Managed teams of up to 10 professionals.",
        "Successfully delivered 1,000+ projects.",
        "Maintained quality performance above 95% across multiple reporting periods.",
        "Worked with global brands including Samsung, Unilever, Mondelez, ExxonMobil, Heineken, and Bacardi.",
        "Contributed to AI-driven quality assurance and process improvement initiatives.",
      ],
      globalBrands: [
        "Samsung",
        "Unilever",
        "Mondelez",
        "ExxonMobil",
        "Heineken",
        "Bacardi",
      ],
    },
    skillGroups: {
      technical: {
        id: "technical-skills",
        title: "Technical Skills",
        subtitle: "Engineering, QA & Survey Architecture",
        items: [
          "Online Survey Programming",
          "Survey Quality Assurance & Testing",
          "Manual Testing",
          "Requirements Analysis",
          "Project Coordination",
          "Process Optimization",
          "Excel & Advanced Excel",
          "Power BI",
          "Prompt Engineering",
          "Python (Fundamentals)",
          "HTML, JavaScript & C++",
        ],
      },
      aiCreative: {
        id: "ai-creative",
        title: "AI & Creative Expertise",
        subtitle: "Generative Systems & Cinematic Direction",
        items: [
          "Generative AI & Prompt Engineering",
          "ChatGPT and Google Gemini",
          "AI-powered workflow automation concepts",
          "AI-assisted survey programming and QA",
          "AI Video Generation",
          "Cinematic AI Content Creation",
          "Character & Environment Design",
          "AI Advertising and Creative Storytelling",
        ],
      },
      dataAnalytics: {
        id: "data-analytics",
        title: "Data Analytics Expertise",
        subtitle: "Business Intelligence & Data Modeling",
        items: [
          "Microsoft Excel & Advanced Excel",
          "Excel Dashboards and Reporting",
          "Power Query",
          "Power BI & DAX",
          "Data Cleaning and Transformation",
          "Data Visualization",
          "Business Reporting and Insights",
          "Python for Data Analytics – NumPy & Pandas (Learning)",
        ],
      },
      leadership: {
        id: "leadership-management",
        title: "Leadership & Management",
        subtitle: "10 Years of Delivery & People Leadership",
        items: [
          "10 years of team leadership and management experience",
          "Team management and performance monitoring",
          "Project planning and resource allocation",
          "Workload distribution and delivery management",
          "Quality control and process improvement",
          "Client and stakeholder coordination",
          "Mentoring and team development",
          "SLA, TAT and productivity management",
        ],
      },
    },
    education: {
      heading: "Education",
      items: [
        {
          degree: "Master of Computer Applications (MCA)",
          field: "Computer Applications & Software Engineering",
        },
      ],
    },
    certifications: {
      heading: "Certifications",
      items: [
        {
          title: "Google AI Professional Certificate",
          issuer: "Google",
        },
        {
          title: "Generative AI and Prompt Engineering",
          issuer: "Professional AI Specialization",
        },
        {
          title: "AI-powered productivity and workflow applications",
          issuer: "Applied AI Productivity",
        },
      ],
    },
    toolsAndTechnologies: {
      heading: "Tools & Technologies",
      rows: [
        {
          category: "AI & GenAI",
          technologies: ["ChatGPT", "Gemini", "Google AI Studio"],
        },
        {
          category: "AI Video",
          technologies: ["Google Flow", "AI Video Generation Tools"],
        },
        {
          category: "Analytics",
          technologies: ["Power BI", "DAX", "Excel", "Power Query"],
        },
        {
          category: "Programming",
          technologies: ["Python", "JavaScript", "HTML", "C++"],
        },
        {
          category: "Survey Platforms",
          technologies: ["ConfirmIT", "WSB", "Survey Manager"],
        },
        {
          category: "Project & Operations",
          technologies: ["Project Lab", "OrangeHRM"],
        },
        {
          category: "Creative",
          technologies: ["AI Prompting", "Character Design", "Video Production"],
        },
      ],
    },
    visionAndGoals: {
      heading: "My Vision and Goals",
      vision:
        "My vision is to combine 19 years of technology and management experience with emerging AI capabilities to build intelligent solutions that improve productivity, automate processes, and transform business operations.",
      goal: "My goal is to grow into AI Automation, Generative AI, and Data Analytics leadership while continuously exploring innovative technology and creative AI applications.",
    },
  },
};
