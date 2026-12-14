import Image from "next/image";
import Link from "next/link";
import { Container, Text } from "@/components/ui";
import { DextaLogo } from "./dexta-logo";

const FOLLOW_LINKS = [
  { label: "Instagram", href: "https://instagram.com/dextaafrica" },
  { label: "LinkedIn", href: "https://linkedin.com/company/dextaafrica" },
  { label: "Facebook", href: "https://facebook.com/dextaafrica" },
  { label: "YouTube", href: "https://youtube.com/@dextaafrica" },
] as const;

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Projects", href: { pathname: "/book-inspection", hash: "steps" } },
  { label: "About Dexta", href: { pathname: "/book-inspection", hash: "plan-visit" } },
  { label: "Insights", href: { pathname: "/book-inspection", hash: "steps" } },
  { label: "Contact", href: { pathname: "/book-inspection", hash: "inspection-form" } },
] as const;

const GET_STARTED_LINKS = [
  { label: "Book an Inspection", href: { pathname: "/book-inspection", hash: "inspection-form" } },
  { label: "Speak to an Advisor", href: { pathname: "/book-inspection", hash: "plan-visit" } },
  { label: "Explore Properties", href: { pathname: "/book-inspection", hash: "steps" } },
  { label: "Disclosure", href: "/book-inspection" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-surface-dark pt-24 pb-12 text-text-inverse lg:pt-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-5">
            <DextaLogo size="md" />

            <div className="mt-10 flex flex-col gap-4">
              <span className="text-caption font-bold tracking-[1.12px] text-text-onDarkMuted uppercase">
                Head Office Address
              </span>
              <address className="max-w-[282px] text-body-md leading-[26px] text-text-onDarkMuted not-italic">
                Space 6a, Block 28, Road 14, Garba Mohammed Lawal Ave, Lekki Peninsula II, Ajah,
                Lagos, Nigeria.
              </address>
            </div>

            <div className="mt-10 flex items-center gap-1.5" aria-label="Regulatory registrations">
              <div className="flex h-[34px] w-[72px] items-center justify-center bg-white px-1 py-1.5">
                <Image
                  src="/images/brand/regulator-1.png"
                  alt="LASRERA"
                  width={56}
                  height={22}
                  className="h-[22px] w-[56px] object-contain"
                />
              </div>
              <div className="flex h-[34px] w-[40px] items-center justify-center bg-white px-1 py-1.5">
                <Image
                  src="/images/brand/regulator-2.png"
                  alt="SCUML"
                  width={32}
                  height={24}
                  className="h-[24px] w-[32px] object-contain"
                />
              </div>
              <div className="flex h-[34px] w-[55px] items-center justify-center bg-white px-1 py-1.5">
                <Image
                  src="/images/brand/regulator-3.png"
                  alt="CAC"
                  width={46}
                  height={16}
                  className="h-[16px] w-[46px] object-contain"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="flex flex-col gap-6">
              <span className="text-caption font-medium tracking-[1.12px] text-text-onDarkMuted uppercase">
                Follow
              </span>
              <ul className="flex flex-col gap-4">
                {FOLLOW_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] leading-5 text-text-inverse transition-opacity hover:opacity-75"
                    >
                      <span>{item.label}</span>
                      <img
                        src="/images/brand/external-indicator.svg"
                        alt=""
                        aria-hidden="true"
                        width={14}
                        height={14}
                        className="size-3.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <span className="text-caption font-medium tracking-[1.12px] text-text-onDarkMuted uppercase">
                Company
              </span>
              <ul className="flex flex-col gap-4">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[15px] leading-5 text-text-inverse transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <span className="text-caption font-medium tracking-[1.12px] text-text-onDarkMuted uppercase">
                Get started
              </span>
              <ul className="flex flex-col gap-4">
                {GET_STARTED_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[15px] leading-5 text-text-inverse transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-border-dark pt-7 sm:flex-row sm:items-center lg:mt-24">
          <Text as="p" variant="small" className="text-text-onDarkMuted">
            © 2026 Dexta Africa. All rights reserved.
          </Text>
          <div className="flex items-center gap-8">
            <Link
              href="/book-inspection"
              className="text-body-sm text-text-onDarkMuted transition-colors hover:text-text-inverse"
            >
              Privacy Policy
            </Link>
            <Link
              href="/book-inspection"
              className="text-body-sm text-text-onDarkMuted transition-colors hover:text-text-inverse"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
