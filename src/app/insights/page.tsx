import { PageHero } from "@/components/layout/page-hero";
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
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Make Better
            <br />
            Property Decisions.
          </>
        }
        description="Stay informed with real estate guides, infrastructure analysis, legal title breakdowns, and perspectives shaping property ownership across Nigeria."
      />
      <InsightsFeatured />
      <InsightsArchive />
    </PageShell>
  );
}
