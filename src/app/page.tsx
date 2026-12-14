import { ClosingCtaBanner } from "@/components/layout/closing-cta-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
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
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HomeHero />
        <HomeProperties />
        <HomeAbout />
        <HomeExpertise />
        <HomeTestimonials />
        <HomePress />
        <HomeInsights />
        <HomeFaq />
        <ClosingCtaBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
