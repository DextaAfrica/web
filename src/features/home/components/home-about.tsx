import Image from "next/image";
import Link from "next/link";
import { Container, Heading, Reveal, Text } from "@/components/ui";

export function HomeAbout() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border-subtle bg-background py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
                About Dexta
              </span>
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

              <Link
                href="/book-inspection"
                className="group inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
              >
                <span>More about Dexta</span>
                <img
                  src="/images/brand/arrow-up-right.svg"
                  alt=""
                  aria-hidden="true"
                  width={22}
                  height={22}
                  className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal
            delayMs={120}
            className="relative aspect-6/5 w-full overflow-hidden bg-surface-muted lg:col-span-7 lg:aspect-auto lg:min-h-140"
          >
            <Image
              src="/images/home/about-image.png"
              alt="Dexta Africa team reviewing property development plans"
              fill
              sizes="(max-width: 1024px) 100vw, 644px"
              className="object-cover object-bottom"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
