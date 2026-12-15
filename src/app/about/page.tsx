import { PageShell } from "@/components/layout/page-shell";
import { AboutApproach, AboutHero, AboutLeadership, AboutMetrics } from "@/features/about";
import { HomeExpertise, HomePress } from "@/features/home";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "About Dexta",
  description:
    "Dexta Africa is a Nigerian real estate development and investment company building thoughtful residential, hospitality, site & service, and mixed-use communities.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <AboutHero />
      <HomeExpertise />
      <AboutApproach />
      <AboutLeadership />
      <AboutMetrics />
      <HomePress />
    </PageShell>
  );
}
