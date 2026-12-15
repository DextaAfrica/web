import { PageShell } from "@/components/layout/page-shell";
import { InsightsArchive, InsightsFeatured } from "@/features/insights";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Insights & Market Intelligence",
  description:
    "Stay informed with Nigerian real estate guides, infrastructure updates, title verification breakdowns, and property market perspectives from Dexta Africa.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <PageShell>
      <InsightsFeatured />
      <InsightsArchive />
    </PageShell>
  );
}
