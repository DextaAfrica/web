import { Container, Heading, Reveal, Text } from "@/components/ui";
import { staggerDelay } from "@/lib/motion";
import { INSPECTION_STEPS } from "../config";

const STEP_ICON_SRC: Record<(typeof INSPECTION_STEPS)[number]["icon"], string> = {
  building: "/images/inspection/icon-account-balance.svg",
  options: "/images/inspection/icon-psychology.svg",
  questions: "/images/inspection/icon-forum.svg",
  "next-step": "/images/inspection/icon-altitude.svg",
};

export function InspectionSteps() {
  return (
    <section id="steps" className="scroll-mt-24 bg-background pt-20 md:pt-28">
      <Container>
        <Reveal className="flex flex-col gap-3 sm:gap-4">
          <Heading as="h2" size="xl" className="font-normal">
            Make the Most of Your Inspection.
          </Heading>
          <Text variant="lead" className="max-w-2xl">
            When you visit a Dexta development, our team will help you understand the property and
            the opportunity.
          </Text>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-4">
          {INSPECTION_STEPS.map((step, idx) => (
            <Reveal key={step.number} delayMs={staggerDelay(idx, 90)} className="flex">
              <article className="flex min-h-60 w-full flex-col justify-between border border-transparent bg-surface-cardDark p-6 text-text-inverse transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/50 sm:min-h-72 sm:p-7 lg:min-h-80 lg:p-8">
                <img
                  src={STEP_ICON_SRC[step.icon]}
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  className="size-9 shrink-0 sm:size-10"
                />

                <div className="mt-10 flex flex-col gap-2.5 sm:mt-14 lg:mt-16 lg:gap-3">
                  <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
                    {step.number}
                  </span>
                  <Heading as="h3" size="sm" className="font-medium text-text-inverse">
                    {step.title}
                  </Heading>
                  <Text variant="body" className="text-text-onDarkMuted">
                    {step.description}
                  </Text>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
