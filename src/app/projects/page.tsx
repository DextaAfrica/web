import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { HomePress, HomeTestimonials } from "@/features/home";
import { ProjectsConfidence, ProjectsGrid, ProjectsHero } from "@/features/projects";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Properties & Developments",
  description:
    "Explore Dexta Africa’s residential, land, and hospitality developments across Lagos and Ogun State.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageShell>
      <ProjectsHero />
      <Suspense fallback={<div className="min-h-160 bg-background" />}>
        <ProjectsGrid />
      </Suspense>
      <ProjectsConfidence />
      <HomeTestimonials />
      <HomePress />
    </PageShell>
  );
}
