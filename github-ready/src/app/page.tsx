import { getFeaturedProjects, getPhotos, getVideos } from "@/lib/assets";
import { HeroSection } from "@/sections/HeroSection";
import { FeaturedProjectsSection } from "@/sections/FeaturedProjectsSection";
import { CreativeShowcaseSection } from "@/sections/CreativeShowcaseSection";
import { ExpertiseSection } from "@/sections/ExpertiseSection";
import { ExperienceTimelineSection } from "@/sections/ExperienceTimelineSection";
import { CTASection } from "@/sections/CTASection";

export default function HomePage() {
  const projects = getFeaturedProjects();
  const photos = getPhotos();
  const videos = getVideos();

  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection projects={projects} />
      <CreativeShowcaseSection photos={photos} videos={videos} />
      <ExpertiseSection />
      <ExperienceTimelineSection />
      <CTASection />
    </>
  );
}
