import Image from "next/image";
import Link from "next/link";
import { buttonVariants, Container, Heading, Reveal, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

export interface ClosingCtaBannerProps {
  topSurface?: "white" | "muted" | undefined;
}

export function ClosingCtaBanner({ topSurface = "white" }: ClosingCtaBannerProps) {
  return (
    <section className="relative pt-20 md:pt-28 lg:pt-32">
      {/* Split background matching Figma Closing CTA / Combined */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[58%]",
          topSurface === "muted" ? "bg-surface-muted" : "bg-background",
        )}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-surface-dark"
      />

      <Container className="relative z-10">
        <Reveal variant="scale">
          <div className="relative flex min-h-105 flex-col items-center justify-center overflow-hidden bg-surface-dark px-5 py-16 text-center text-text-inverse sm:min-h-130 sm:px-12 sm:py-20 lg:min-h-151">
            <Image
              src="/images/inspection/cta-panel.png"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1280px) 100vw, 1312px"
              className="pointer-events-none object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-surface-dark/78"
            />

            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
              <Heading
                as="h2"
                size="display-xl"
                className="text-[clamp(2rem,4.5vw,5rem)] leading-[1.04] font-medium text-text-inverse"
              >
                Your Next Property
                <br />
                Could Be Your Next Chapter.
              </Heading>

              <Text variant="lead" className="mt-5 max-w-160 text-text-onDarkMuted sm:mt-7">
                Whether you&apos;re buying your first property, securing a home for your family or
                growing your investment portfolio, we&apos;re here to help you take the next step.
              </Text>

              <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-12 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  href={ROUTES.BOOK_INSPECTION}
                  className={buttonVariants({
                    variant: "primary",
                    size: "md",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Book an Inspection
                </Link>
                <Link
                  href={ROUTES.PROPERTIES}
                  className={buttonVariants({
                    variant: "outlineDark",
                    size: "md",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Explore Properties
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
