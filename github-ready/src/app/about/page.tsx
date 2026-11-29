import type { Metadata } from "next";
import { AboutPageContent } from "@/sections/AboutPageContent";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Career journey, 19 years of survey engineering and QA leadership, Generative AI expertise, Data Analytics skills, education, and contact information for Joseph Devender Reddy Gayam.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
