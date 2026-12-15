import { PageShell } from "@/components/layout/page-shell";
import {
  HomeAbout,
  HomeExpertise,
  HomeFaq,
  HomeHero,
  HomeInsights,
  HomePress,
  HomeProperties,
  HomeTestimonials,
} from "@/features/home";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Live. Invest. Build a Legacy.",
  description:
    "Dexta Africa is a Nigerian real estate development and investment company creating quality residential, hospitality, site & service, and mixed-use communities.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell>
      <HomeHero />
      <HomeProperties />
      <HomeAbout />
      <HomeExpertise />
      <HomeTestimonials />
      <HomePress />
      <HomeInsights />
      <HomeFaq />
    </PageShell>
  );
}
