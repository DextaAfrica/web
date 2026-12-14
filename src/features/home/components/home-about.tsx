import Image from "next/image";
import { ActionLink, Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export function HomeAbout() {
  return (
    <Section id="about" surface="white" spacing="lg" bordered className="scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5 lg:py-2">
            <div className="flex flex-col gap-4">
              <Eyebrow>About Dexta</Eyebrow>
              <Heading as="h2" size="xl" className="font-normal">
                Real Estate Built
                <br />
                Around What Matters.
              </Heading>
            </div>

            <div className="flex flex-col items-start gap-7">
              <Text variant="lead" className="text-text-primary">
                Dexta is a Nigerian real estate company creating quality communities and property
                opportunities for individuals, families and investors.
              </Text>

              <div className="grid w-full grid-cols-2 gap-6 border-t border-border-subtle pt-6">
                <div>
                  <span className="block font-display text-heading-sm font-medium text-text-primary">
                    Lagos &amp; Ogun
                  </span>
                  <span className="mt-0.5 block text-body-sm text-text-secondary">
                    Prime growth corridors
                  </span>
                </div>
                <div>
                  <span className="block font-display text-heading-sm font-medium text-text-primary">
                    Verified Titles
                  </span>
                  <span className="mt-0.5 block text-body-sm text-text-secondary">
                    Transparent documentation
                  </span>
                </div>
              </div>

              <ActionLink href={ROUTES.BOOK_INSPECTION}>More about Dexta</ActionLink>
            </div>
          </Reveal>

          <Reveal
            delayMs={120}
            className="relative aspect-4/5 w-full overflow-hidden bg-surface-muted sm:aspect-square lg:col-span-7 lg:aspect-auto lg:h-140"
          >
            <Image
              src="/images/home/about-image.png"
              alt="Dexta Africa team reviewing property development plans"
              fill
              sizes="(max-width: 1024px) 100vw, 644px"
              className="object-cover object-[50%_20%]"
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
