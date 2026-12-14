import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  InspectionBooking,
  InspectionCtaBanner,
  InspectionHero,
  InspectionSteps,
} from "@/features/inspection";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Book an Inspection",
  description:
    "Schedule a property inspection with Dexta Africa. Experience the location, explore the development, and get your questions answered.",
  path: "/book-inspection",
});

export default function BookInspectionPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <InspectionHero />
        <InspectionBooking />
        <InspectionSteps />
        <InspectionCtaBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
