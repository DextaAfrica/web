import Image from "next/image";
import { Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { CONFIDENCE_PILLARS } from "../data";

export function ProjectsConfidence() {
  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="flex flex-col gap-4">
              <Eyebrow>Why Dexta</Eyebrow>
              <Heading as="h2" size="xl" className="font-normal">
                Property Ownership
                <br />
                With Confidence.
              </Heading>
            </div>

            <div className="mt-8 border-t border-border-subtle sm:mt-10">
              {CONFIDENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex flex-col gap-2 border-b border-border-subtle py-6"
                >
                  <Heading as="h3" size="sm" className="font-medium">
                    {pillar.title}
                  </Heading>
                  <Text variant="small">{pillar.description}</Text>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={120} variant="scale" className="lg:col-span-6">
            <div className="group relative aspect-4/3 w-full overflow-hidden bg-surface-subtle">
              <Image
                src="/images/projects/confidence-home.png"
                alt="Modern residential architecture developed with long-term value"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
