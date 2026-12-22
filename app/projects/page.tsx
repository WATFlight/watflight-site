import type { Metadata } from "next";
import { ProjectCta } from "@/components/sections/projects/project-cta";
import { ProjectEfforts } from "@/components/sections/projects/project-efforts";
import { ProjectHero } from "@/components/sections/projects/project-hero";
import { Rule } from "@/components/ui/rule";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "GV-00, a lithium-battery UAV, and GV-01, a fuel-cell electric UAV: two development efforts by the WATFlight student design team at the University of Waterloo.",
  path: "/projects",
});

// Projects (from Figma frame 333:496, simplified): the hero, the two development efforts with a "More coming"
// line, and the call-to-action band. A full-width #2B2B2B rule sits under the hero. The sticky header turns light only while the cream band is under it.
export default function ProjectsPage() {
  return (
    <>
      <ProjectHero />
      <Rule />
      <ProjectEfforts />
      <ProjectCta />
    </>
  );
}
