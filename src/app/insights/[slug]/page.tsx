import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { InsightArticleView } from "@/features/insights";
import { getInsightBySlug, getRelatedInsights, INSIGHT_SLUGS } from "@/features/insights/data";
import { constructMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INSIGHT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return constructMetadata({ title: "Article Not Found" });
  }
  return constructMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = getRelatedInsights(slug);

  return (
    <PageShell>
      <InsightArticleView article={article} related={related} />
    </PageShell>
  );
}
