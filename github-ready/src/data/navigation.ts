export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const navigationItems: NavItem[] = [
  {
    label: "HOME",
    href: "/",
    description: "Cinematic overview, featured projects, and expertise",
  },
  {
    label: "PHOTOS",
    href: "/photos",
    description: "Curated photography and AI visual artwork gallery",
  },
  {
    label: "VIDEOS",
    href: "/videos",
    description: "AI video production, cinema reels, and creative experiments",
  },
  {
    label: "ABOUT",
    href: "/about",
    description: "19-year career journey, skills, leadership, and vision",
  },
];
