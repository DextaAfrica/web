import Image from "next/image";
import Link from "next/link";
import { Container, Heading, Reveal, Text } from "@/components/ui";
import { EXPERTISE_ITEMS } from "../data";

export function HomeExpertise() {
  return (
    <section className="bg-surface-dark py-20 text-text-inverse md:py-28 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
                  Our expertise
                </span>
                <Heading as="h2" size="xl" className="font-normal text-text-inverse">
                  From Land to
                  <br />
                  Lasting Developments.
                </Heading>
              </div>

              <Text variant="lead" className="max-w-114.25 text-text-onDarkMuted">
                Dexta operates across key areas of real estate development, creating opportunities
                across different stages.
              </Text>
            </div>

            <div className="relative aspect-video w-full max-w-104 overflow-hidden bg-surface-cardDark">
              <Image
                src="/images/home/expertise-image.png"
                alt="Dexta Africa real estate advisory session"
                fill
                sizes="(max-width: 1024px) 100vw, 416px"
                className="object-cover object-bottom"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:gap-y-20">
            {EXPERTISE_ITEMS.map((item, idx) => (
              <Reveal
                key={item.title}
                delayMs={idx * 80}
                className="group flex flex-col items-start border-t border-border-dark pt-8 transition-colors duration-300 hover:border-brand-primary/60"
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="size-8 shrink-0"
                />

                <Heading as="h3" size="sm" className="mt-7 font-medium text-text-inverse">
                  {item.title}
                </Heading>

                <Text variant="body" className="mt-2.5 text-text-onDarkMuted">
                  {item.description}
                </Text>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                >
                  <span>Explore</span>
                  <img
                    src="/images/brand/arrow-up-right.svg"
                    alt=""
                    aria-hidden="true"
                    width={22}
                    height={22}
                    className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
