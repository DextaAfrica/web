import Image from "next/image";
import { ActionLink, Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { EXPERTISE_ITEMS } from "../data";

export function HomeExpertise() {
  return (
    <Section surface="dark" spacing="lg">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <Eyebrow>Our expertise</Eyebrow>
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
                className="object-cover object-top"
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

                <ActionLink href={item.href} className="mt-6">
                  Explore
                </ActionLink>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
