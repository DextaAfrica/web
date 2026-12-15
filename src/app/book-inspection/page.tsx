import { PageShell } from "@/components/layout/page-shell";
import { InspectionBooking, InspectionHero, InspectionSteps } from "@/features/inspection";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Book an Inspection",
  description:
    "Schedule a property inspection with Dexta Africa. Experience the location, explore the development, and get your questions answered.",
  path: "/book-inspection",
});

export default function BookInspectionPage() {
  return (
    <PageShell>
      <InspectionHero />
      <InspectionBooking />
      <InspectionSteps />
    </PageShell>
  );
}
