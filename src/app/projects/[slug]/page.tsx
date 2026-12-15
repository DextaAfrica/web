import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import {
  ProjectFeatures,
  ProjectGalleryHero,
  ProjectHighlights,
  ProjectOverview,
  ProjectPricing,
} from "@/features/projects";
import { getProjectBySlug, PROJECT_SLUGS } from "@/features/projects/data";
import { constructMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return constructMetadata({ title: "Property Not Found" });
  }
  return constructMetadata({
    title: project.name,
    description: `${project.name} in ${project.location} — ${project.tagline}`,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <PageShell>
      <ProjectGalleryHero project={project} />
      <ProjectOverview project={project} />
      <ProjectFeatures project={project} />
      <ProjectPricing project={project} />
      <ProjectHighlights project={project} />
    </PageShell>
  );
}
