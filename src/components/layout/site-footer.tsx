import Image from "next/image";
import Link from "next/link";
import { Container, Text } from "@/components/ui";
import { ROUTES } from "@/lib/routes";
import { DextaLogo } from "./dexta-logo";

const FOLLOW_LINKS = [
  { label: "Instagram", href: "https://instagram.com/dextaafrica" },
  { label: "LinkedIn", href: "https://linkedin.com/company/dextaafrica" },
  { label: "Facebook", href: "https://facebook.com/dextaafrica" },
  { label: "YouTube", href: "https://youtube.com/@dextaafrica" },
] as const;

const COMPANY_LINKS = [
  { label: "Home", href: ROUTES.HOME },
  { label: "Our Projects", href: ROUTES.PROPERTIES },
  { label: "About Dexta", href: ROUTES.ABOUT },
  { label: "Insights", href: ROUTES.INSIGHTS },
  { label: "Contact", href: ROUTES.BOOK_INSPECTION },
] as const;

const GET_STARTED_LINKS = [
  { label: "Book an Inspection", href: ROUTES.BOOK_INSPECTION },
  { label: "Speak to an Advisor", href: ROUTES.PLAN_VISIT },
  { label: "Explore Properties", href: ROUTES.PROPERTIES },
  { label: "Disclosure", href: ROUTES.FAQ },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-surface-dark pt-20 pb-10 text-text-inverse sm:pt-24 lg:pt-32 lg:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col lg:col-span-5">
            <Link href={ROUTES.HOME} className="w-fit">
              <DextaLogo size="md" />
            </Link>

            <div className="mt-10 flex flex-col gap-3">
              <span className="text-caption font-bold tracking-[1.12px] text-text-onDarkMuted uppercase">
                Head Office Address
              </span>
              <address className="max-w-70.5 text-body-md leading-6.5 text-text-onDarkMuted not-italic">
                Space 6a, Block 28, Road 14, Garba Mohammed Lawal Ave, Lekki Peninsula II, Ajah,
                Lagos, Nigeria.
              </address>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-body-sm">
              <a
                href="tel:+2348160144427"
                className="text-text-inverse transition-opacity hover:opacity-75"
              >
                +2348160144427
              </a>
              <a
                href="mailto:info@dextaafrica.com"
                className="text-text-onDarkMuted transition-colors hover:text-text-inverse"
              >
                info@dextaafrica.com
              </a>
            </div>

            <div className="mt-8 flex items-center gap-1.5" aria-label="Regulatory registrations">
              <div className="flex h-8.5 w-18 items-center justify-center bg-white px-1 py-1.5">
                <Image
                  src="/images/brand/regulator-1.png"
                  alt="LASRERA"
                  width={56}
                  height={22}
                  className="h-5.5 w-14 object-contain"
                />
              </div>
              <div className="flex h-8.5 w-10 items-center justify-center bg-white px-1 py-1.5">
                <Image
                  src="/images/brand/regulator-2.png"
                  alt="SCUML"
                  width={32}
                  height={24}
                  className="h-6 w-8 object-contain"
                />
              </div>
              <div className="flex h-8.5 w-13.75 items-center justify-center bg-white px-1 py-1.5">
                <Image
                  src="/images/brand/regulator-3.png"
                  alt="CAC"
                  width={46}
                  height={16}
                  className="h-4 w-11.5 object-contain"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="flex flex-col gap-5 sm:gap-6">
              <span className="text-caption font-medium tracking-[1.12px] text-text-onDarkMuted uppercase">
                Follow
              </span>
              <ul className="flex flex-col gap-3.5 sm:gap-4">
                {FOLLOW_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[15px] leading-5 text-text-inverse transition-opacity hover:opacity-80"
                    >
                      <span>{item.label}</span>
                      <img
                        src="/images/brand/external-indicator.svg"
                        alt=""
                        aria-hidden="true"
                        width={14}
                        height={14}
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6">
              <span className="text-caption font-medium tracking-[1.12px] text-text-onDarkMuted uppercase">
                Company
              </span>
              <ul className="flex flex-col gap-3.5 sm:gap-4">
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

            <div className="flex flex-col gap-5 sm:gap-6">
              <span className="text-caption font-medium tracking-[1.12px] text-text-onDarkMuted uppercase">
                Get started
              </span>
              <ul className="flex flex-col gap-3.5 sm:gap-4">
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

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border-dark pt-7 sm:flex-row sm:items-center lg:mt-24">
          <Text as="p" variant="small" className="text-text-onDarkMuted">
            © 2026 Dexta Africa. All rights reserved.
          </Text>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <Link
              href={ROUTES.BOOK_INSPECTION}
              className="text-body-sm text-text-onDarkMuted transition-colors hover:text-text-inverse"
            >
              Privacy Policy
            </Link>
            <Link
              href={ROUTES.BOOK_INSPECTION}
              className="text-body-sm text-text-onDarkMuted transition-colors hover:text-text-inverse"
            >
              Terms &amp; Conditions
            </Link>
            <a
              href="#main-content"
              className="text-body-sm font-medium text-text-inverse transition-opacity hover:opacity-75"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
