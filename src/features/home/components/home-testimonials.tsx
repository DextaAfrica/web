"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Container, Heading, Reveal, Section, SectionHeader, Text } from "@/components/ui";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { TESTIMONIALS } from "../data";

function ScrollRevealQuote({ quote, activeId }: { quote: string; activeId: string }) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const progress = useScrollProgress(quoteRef);
  const words = quote.split(" ");
  const totalWords = Math.max(words.length - 1, 1);

  // Reading front starts at 38% so opening lines are crisp, then sweeps to 100% on scroll.
  const revealFront = 0.38 + progress * 0.62;

  return (
    <blockquote
      ref={quoteRef}
      key={activeId}
      className="animate-hero-in max-w-177 font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.31] font-normal tracking-[-0.005em] text-text-primary"
    >
      {words.map((word, idx) => {
        const position = idx / totalWords;
        const distance = position - revealFront;
        const opacity = distance <= 0 ? 1 : Math.max(0.22, Number((1 - distance * 2.1).toFixed(2)));

        return (
          <span
            key={`${activeId}-${idx}`}
            style={{ opacity }}
            className="inline-block transition-opacity duration-200 ease-out"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </blockquote>
  );
}

export function HomeTestimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index % total]!;
  const fullQuote = `${active.leadQuote} ${active.mutedQuote}`;
  const slideProgress = (((index % total) + 1) / total) * 100;

  const handlePrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setIndex((prev) => (prev + 1) % total);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <Section surface="white" spacing="md">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Testimonials"
            title={
              <>
                Real People.
                <br />
                Real Property Journeys.
              </>
            }
            description="Hear from real customers as they share their experiences, discoveries and journeys to finding the right property."
          />
        </Reveal>

        <Reveal delayMs={100} variant="scale">
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-roledescription="carousel"
            aria-label="Client and leadership testimonials"
            className="group mt-10 flex flex-col justify-between gap-12 border border-border-subtle bg-surface-muted p-6 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:p-10 lg:mt-14 lg:min-h-132 lg:p-12"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-caption text-text-primary tabular-nums">
                  {String((index % total) + 1).padStart(2, "0")}
                </span>
                <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
                <span className="font-mono text-caption text-text-muted tabular-nums">
                  {String(total).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-xs tracking-wider text-text-muted uppercase sm:inline">
                  Verified Perspective
                </span>
                <div className="h-0.5 w-20 overflow-hidden bg-border-subtle" aria-hidden="true">
                  <div
                    className="h-full bg-brand-primary transition-all duration-500 ease-out"
                    style={{ width: `${slideProgress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end py-2">
              <ScrollRevealQuote quote={fullQuote} activeId={active.id} />
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-border-subtle pt-6 sm:flex-row sm:items-end">
              <div
                key={`${active.id}-meta`}
                className="animate-hero-in flex items-end gap-5 sm:gap-6"
              >
                <div className="relative h-40 w-36 shrink-0 overflow-hidden bg-surface-subtle sm:h-53.5 sm:w-48">
                  <Image
                    src={active.portrait}
                    alt={active.author}
                    fill
                    sizes="192px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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

              <div
                className="flex items-center gap-3"
                role="group"
                aria-label="Testimonial controls"
              >
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="group/btn flex size-14 cursor-pointer items-center justify-center border border-border-subtle bg-surface transition-all duration-200 hover:border-border-strong hover:bg-surface-subtle"
                >
                  <img
                    src="/images/home/icon-arrow-left.svg"
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="size-5 transition-transform duration-200 group-hover/btn:-translate-x-0.5"
                  />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="group/btn flex size-14 cursor-pointer items-center justify-center border border-border-subtle bg-surface transition-all duration-200 hover:border-border-strong hover:bg-surface-subtle"
                >
                  <img
                    src="/images/home/icon-arrow-right-dark.svg"
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="size-5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
