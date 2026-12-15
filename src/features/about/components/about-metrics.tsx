import {
  AnimatedCounter,
  Container,
  Reveal,
  Section,
  SectionHeader,
  SpotlightCard,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { ABOUT_METRICS } from "../data";

export function AboutMetrics() {
  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Track Record"
            title={
              <>
                Built on Experience.
                <br />
                Backed by Results.
              </>
            }
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-14">
          {ABOUT_METRICS.map((metric, idx) => (
            <Reveal key={metric.label} delayMs={staggerDelay(idx, 90)} className="flex">
              <SpotlightCard
                className={cn(
                  "flex min-h-64 w-full flex-col justify-between border border-border-dark p-8 text-text-inverse transition-transform duration-300 hover:-translate-y-1 sm:min-h-80 sm:p-10",
                  metric.surfaceClass,
                )}
              >
                <span className="h-0.5 w-8 bg-brand-primary" aria-hidden="true" />

                <div className="flex flex-col gap-2">
                  <p className="font-display text-[clamp(3rem,4.5vw,4.5rem)] leading-none font-medium tracking-[-0.02em] text-text-inverse">
                    <AnimatedCounter value={metric.value} />
                  </p>
                  <p className="text-body-lg text-text-onDarkMuted">{metric.label}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
