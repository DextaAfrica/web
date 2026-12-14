"use client";

import { useState } from "react";
import Image from "next/image";
import { Container, Heading, Reveal, Text } from "@/components/ui";
import { TESTIMONIALS } from "../data";

export function HomeTestimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index % total]!;

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section className="bg-background py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
                Testimonials
              </span>
              <Heading as="h2" size="xl" className="font-normal">
                Real People.
                <br />
                Real Property Journeys.
              </Heading>
            </div>

            <Text variant="lead" className="max-w-110.75">
              Hear from real customers as they share their experiences, discoveries and journeys to
              finding the right property.
            </Text>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div
            key={active.id}
            className="animate-hero-in mt-10 flex flex-col justify-between gap-12 bg-surface-muted p-6 sm:p-10 lg:mt-14 lg:min-h-125.75 lg:p-12"
          >
            <div className="flex justify-end">
              <blockquote className="max-w-177 font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.31] font-normal tracking-[-0.005em] text-text-primary">
                <span>{active.leadQuote} </span>
                <span className="text-text-muted">{active.mutedQuote}</span>
              </blockquote>
            </div>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="flex items-end gap-5 sm:gap-6">
                <div className="relative h-40 w-36 shrink-0 overflow-hidden bg-surface-subtle sm:h-53.5 sm:w-48">
                  <Image
                    src={active.portrait}
                    alt={active.author}
                    fill
                    sizes="192px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <Heading as="h3" size="sm" className="font-medium">
                    {active.author}
                  </Heading>
                  <Text as="span" variant="small">
                    {active.role}
                  </Text>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-caption text-text-muted tabular-nums">
                  {String((index % total) + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>

                <div
                  className="flex items-center gap-3"
                  role="group"
                  aria-label="Testimonial controls"
                >
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="flex size-14 cursor-pointer items-center justify-center bg-surface transition-colors hover:bg-border-subtle"
                  >
                    <img
                      src="/images/home/icon-arrow-left.svg"
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="size-5"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="flex size-14 cursor-pointer items-center justify-center bg-surface transition-colors hover:bg-border-subtle"
                  >
                    <img
                      src="/images/home/icon-arrow-right-dark.svg"
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="size-5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
