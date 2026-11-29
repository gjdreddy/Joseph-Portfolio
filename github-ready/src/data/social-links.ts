export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  icon: "linkedin" | "github" | "youtube" | "instagram" | "mail" | "globe";
}

/**
 * Edit your social media profiles here.
 * Replace placeholder URLs with your live profile URLs at any time.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:g.j.d.reddy@gmail.com",
    handle: "g.j.d.reddy@gmail.com",
    icon: "mail",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joseph-devender-reddy-gayam",
    handle: "LinkedIn Profile",
    icon: "linkedin",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@jopraaiworld",
    handle: "AI Video Showcase",
    icon: "youtube",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/josephdevenderreddy",
    handle: "Technical Repositories",
    icon: "github",
  },
];
