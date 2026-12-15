"use client";

import { useState } from "react";
import Image from "next/image";
import { Container, Heading, Reveal, Section, SectionHeader, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { LEADERSHIP_MEMBERS } from "../data";

type FilterValue = "all" | "executive" | "board";

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Leadership" },
  { value: "executive", label: "Executive Team" },
  { value: "board", label: "Board" },
];

export function AboutLeadership() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleMembers =
    filter === "all"
      ? LEADERSHIP_MEMBERS
      : LEADERSHIP_MEMBERS.filter((member) => member.category === filter);

  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Leadership"
            title={
              <>
                The Team Behind
                <br />
                Every Development.
              </>
            }
            action={
              <div
                role="tablist"
                aria-label="Filter leadership team"
                className="flex w-full flex-nowrap overflow-x-auto border border-border-subtle bg-surface-muted p-1 sm:inline-flex sm:w-auto sm:flex-wrap"
              >
                {FILTERS.map((item) => {
                  const isActive = filter === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(item.value)}
                      className={cn(
                        "shrink-0 cursor-pointer touch-manipulation px-4 py-2 text-body-sm font-medium whitespace-nowrap transition-colors duration-200",
                        isActive
                          ? "bg-surface text-text-primary shadow-xs"
                          : "text-text-secondary hover:text-text-primary",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            }
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {visibleMembers.map((member, idx) => (
            <Reveal key={member.id} delayMs={staggerDelay(idx, 90)} className="flex">
              <article className="group flex w-full flex-col">
                <div className="relative aspect-square w-full overflow-hidden bg-surface-subtle">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 421px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 flex flex-col gap-1">
                  <Heading as="h3" size="md" className="font-medium">
                    {member.name}
                  </Heading>
                  <Text as="span" variant="small">
                    {member.role}
                  </Text>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
