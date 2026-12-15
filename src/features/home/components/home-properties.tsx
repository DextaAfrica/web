"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { FEATURED_PROPERTIES } from "../data";

export function HomeProperties() {
  const [startIndex, setStartIndex] = useState(0);
  const total = FEATURED_PROPERTIES.length;

  const visibleProperties = [
    FEATURED_PROPERTIES[startIndex % total]!,
    FEATURED_PROPERTIES[(startIndex + 1) % total]!,
  ];

  const handlePrev = () => {
    trackEvent("carousel_navigate", { section: "home_properties", direction: "prev" });
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    trackEvent("carousel_navigate", { section: "home_properties", direction: "next" });
    setStartIndex((prev) => (prev + 1) % total);
  };

  return (
    <Section id="properties" surface="white" spacing="md" className="scroll-mt-24">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-3 sm:gap-4">
              <Eyebrow>Explore our properties</Eyebrow>
              <Heading as="h2" size="xl" className="font-normal">
                Find Your Next Opportunity.
              </Heading>
            </div>

            <div
              className="flex items-center gap-3"
              role="group"
              aria-label="Property carousel controls"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous properties"
                className="group/btn flex size-14 cursor-pointer items-center justify-center bg-surface-muted transition-colors hover:bg-border-subtle"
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
                aria-label="Next properties"
                className="group/btn flex size-14 cursor-pointer items-center justify-center bg-brand-primary transition-colors hover:bg-brand-primaryHover"
              >
                <img
                  src="/images/home/icon-arrow-right.svg"
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="size-5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2">
          {visibleProperties.map((property, idx) => (
            <Reveal key={`${property.id}-${startIndex}`} delayMs={idx * 90}>
              <Link
                href={property.href}
                onClick={() =>
                  trackEvent("property_card_click", {
                    propertyId: property.id,
                    propertyName: property.name,
                    location: "home_properties",
                  })
                }
                className="group flex flex-col overflow-hidden border border-transparent transition-colors duration-300 hover:border-border-subtle"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 644px"
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                      property.imageClass ?? "object-center",
                    )}
                  />
                </div>

                <div className="flex flex-col gap-4 bg-surface-muted p-6 sm:p-8">
                  <span className="text-caption font-medium tracking-[1.12px] text-text-secondary uppercase">
                    {property.category}
                  </span>

                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex flex-col gap-1.5">
                      <Heading
                        as="h3"
                        size="md"
                        className="text-2xl font-medium tracking-[0.02em] text-text-primary"
                      >
                        {property.name}
                      </Heading>
                      <Text as="span" variant="small">
                        {property.location}
                      </Text>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:justify-end sm:gap-8">
                      <div className="flex flex-col sm:items-end sm:text-right">
                        <span className="text-[13px] leading-[18px] text-text-secondary">
                          Starting from
                        </span>
                        <span className="font-display text-2xl font-medium tracking-[0.02em] text-text-primary">
                          {property.price}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border-strong transition-colors group-hover:border-brand-primary"
                      >
                        <img
                          src="/images/home/arrow-circle.svg"
                          alt=""
                          width={24}
                          height={24}
                          className="size-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
