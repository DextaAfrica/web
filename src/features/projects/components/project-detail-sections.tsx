import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  buttonVariants,
  Container,
  Eyebrow,
  Heading,
  Reveal,
  Section,
  SectionHeader,
  SpotlightCard,
  Text,
} from "@/components/ui";
import { staggerDelay } from "@/lib/motion";
import { ROUTES } from "@/lib/routes";
import { buildHref } from "@/lib/url";
import type { ProjectDetail } from "../data";

export function ProjectOverview({ project }: { project: ProjectDetail }) {
  return (
    <Section surface="white" spacing="md">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <Eyebrow>Project Overview</Eyebrow>
            <Heading as="h2" size="xl" className="font-normal">
              {project.overviewTitle}
            </Heading>
            <div className="mt-2 flex flex-col gap-4">
              {project.overviewParagraphs.map((paragraph) => (
                <Text key={paragraph} variant="body">
                  {paragraph}
                </Text>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 border border-border-subtle bg-surface-muted p-5 transition-colors hover:border-border-strong"
                >
                  <span className="text-body-sm text-text-secondary">{spec.label}</span>
                  <span className="font-display text-heading-sm font-medium text-text-primary">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export function ProjectFeatures({ project }: { project: ProjectDetail }) {
  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Amenities"
            title="Key Features"
            description="Thoughtfully designed for modern living"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {project.features.map((feature, idx) => (
            <Reveal key={feature} delayMs={staggerDelay(idx, 60)} className="flex">
              <div className="flex w-full items-center gap-3 border border-border-subtle bg-surface-muted p-6 transition-colors hover:border-border-strong">
                <span className="size-2 shrink-0 bg-brand-primary" aria-hidden="true" />
                <span className="text-body-md font-medium text-text-primary">{feature}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProjectPricing({ project }: { project: ProjectDetail }) {
  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Investment Options"
            title="Pricing & Availability"
            description="Flexible options to make ownership simpler"
          />
        </Reveal>

        <Reveal delayMs={100} variant="scale">
          <div className="mt-10 grid grid-cols-1 items-center gap-8 border border-border-subtle bg-surface-muted p-6 sm:p-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
              {project.pricingTiers.map((tier) => (
                <div
                  key={tier.unitType}
                  className="flex flex-col gap-1 border border-border-subtle bg-surface p-6 transition-colors hover:border-brand-primary/50"
                >
                  <p className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight font-medium text-brand-primary">
                    {tier.price}
                  </p>
                  <p className="text-body-md font-medium text-text-primary">{tier.unitType}</p>
                </div>
              ))}

              <Link
                href={buildHref(ROUTES.BOOK_INSPECTION, { project: project.slug }) as Route}
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "mt-2 w-full sm:w-fit",
                })}
              >
                Schedule Private Viewing
              </Link>
            </div>

            <div className="group relative aspect-4/3 w-full overflow-hidden bg-surface-subtle lg:col-span-7">
              <Image
                src={project.pricingImage}
                alt={`${project.name} interior showcase`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export function ProjectHighlights({ project }: { project: ProjectDetail }) {
  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <Reveal>
          <SectionHeader eyebrow="Value Proposition" title="More Than Land. A Place to Build." />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {project.highlights.map((item, idx) => (
            <Reveal key={item.title} delayMs={staggerDelay(idx, 80)} className="flex">
              <SpotlightCard className="flex min-h-72 w-full flex-col justify-between border border-border-dark bg-surface-cardDark p-7 text-text-inverse transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <span className="h-0.5 w-8 bg-brand-primary" aria-hidden="true" />
                <div className="mt-12 flex flex-col gap-3">
                  <Heading as="h3" size="sm" className="font-medium text-text-inverse">
                    {item.title}
                  </Heading>
                  <Text variant="small" className="text-text-onDarkMuted">
                    {item.description}
                  </Text>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
