import Image from "next/image";
import Link from "next/link";
import { buttonVariants, Container, Eyebrow, Heading, Text } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export function ProjectsHero() {
  return (
    <section className="relative flex min-h-[min(86dvh,780px)] items-center overflow-hidden bg-surface-dark py-20 text-text-inverse sm:py-28 lg:py-32">
      <Image
        src="/images/inspection/africa-dot-map.png"
        alt=""
        aria-hidden="true"
        width={506}
        height={463}
        priority
        className="pointer-events-none absolute top-1/2 left-1/3 h-80 w-auto -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.07] select-none sm:h-110 lg:h-136"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-start lg:col-span-6">
            <Eyebrow className="animate-hero-in">Properties</Eyebrow>

            <Heading
              as="h1"
              size="display-xl"
              style={{ animationDelay: "90ms" }}
              className="animate-hero-in mt-4 font-medium tracking-[-0.02em] text-text-inverse"
            >
              Purposeful
              <br />
              Developments.
              <br />
              Lasting Value.
            </Heading>

            <Text
              style={{ animationDelay: "180ms" }}
              variant="lead"
              className="animate-hero-in mt-6 max-w-128 text-text-onDarkMuted sm:mt-7"
            >
              Explore our residential, land and hospitality developments, with opportunities to
              build, own a home or invest in promising properties.
            </Text>

            <div
              style={{ animationDelay: "260ms" }}
              className="animate-hero-in mt-9 flex w-full flex-col gap-3 sm:mt-11 sm:w-auto sm:flex-row sm:items-center"
            >
              <a
                href="#properties-grid"
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "w-full sm:w-auto",
                })}
              >
                Explore Properties
              </a>
              <Link
                href={ROUTES.BOOK_INSPECTION}
                className={buttonVariants({
                  variant: "outlineDark",
                  size: "md",
                  className: "w-full sm:w-auto",
                })}
              >
                Book an Inspection
              </Link>
            </div>
          </div>

          <div style={{ animationDelay: "150ms" }} className="animate-hero-in lg:col-span-6">
            <div className="group relative aspect-square w-full overflow-hidden bg-surface-cardDark lg:aspect-auto lg:h-136">
              <Image
                src="/images/projects/projects-hero.png"
                alt="Aerial view of a Dexta Africa residential development"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
