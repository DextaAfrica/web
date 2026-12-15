import { PageShell } from "@/components/layout/page-shell";
import { ContactHero, ContactSection } from "@/features/contact";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Dexta Africa by phone, WhatsApp, email, or visit our Lekki Peninsula II office in Lagos, Nigeria.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell>
      <ContactHero />
      <ContactSection />
    </PageShell>
  );
}
