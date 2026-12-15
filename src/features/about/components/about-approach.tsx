import { Container, Heading, Reveal, Section, SectionHeader, Text } from "@/components/ui";
import { staggerDelay } from "@/lib/motion";
import { APPROACH_PILLARS } from "../data";

export function AboutApproach() {
  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Our Approach"
            title={
              <>
                Thoughtful Development.
                <br />
                Deliberate Decisions.
              </>
            }
            description="We approach every development with a focus on location, planning, quality and long-term value."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {APPROACH_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delayMs={staggerDelay(idx, 80)} className="flex">
              <article className="group flex w-full flex-col justify-between border border-border-subtle bg-surface-muted p-7 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong sm:min-h-80 sm:p-8">
                <div className="flex size-12 items-center justify-center bg-surface">
                  <img
                    src={pillar.icon}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    className="size-6"
                  />
                </div>

                <div className="mt-12 flex flex-col gap-3">
                  <Heading as="h3" size="sm" className="font-medium">
                    {pillar.title}
                  </Heading>
                  <Text variant="small">{pillar.description}</Text>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
