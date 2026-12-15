"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Container, Heading, Reveal, Section, SectionHeader } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { PROJECT_LISTINGS, type ProjectCategoryGroup } from "../data";

const CATEGORY_TABS: { value: ProjectCategoryGroup; label: string }[] = [
  { value: "all", label: "All Properties" },
  { value: "apartments", label: "Apartments" },
  { value: "estates", label: "Estates" },
  { value: "land-resort", label: "Land & Resort" },
];

export function ProjectsGrid() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const initialGroup: ProjectCategoryGroup = CATEGORY_TABS.some(
    (tab) => tab.value === categoryParam,
  )
    ? (categoryParam as ProjectCategoryGroup)
    : "all";

  const [selectedGroup, setSelectedGroup] = useState<ProjectCategoryGroup>(initialGroup);

  const visibleProjects =
    selectedGroup === "all"
      ? PROJECT_LISTINGS
      : PROJECT_LISTINGS.filter((item) => item.group === selectedGroup);

  return (
    <Section id="properties-grid" surface="white" spacing="md" className="scroll-mt-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Explore our properties"
            title="Find Your Next Opportunity."
            action={
              <div
                role="tablist"
                aria-label="Filter properties by type"
                className="flex w-full flex-nowrap overflow-x-auto border border-border-subtle bg-surface-muted p-1 sm:inline-flex sm:w-auto sm:flex-wrap"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = selectedGroup === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedGroup(tab.value);
                        trackEvent("property_filter_change", { category: tab.value });
                      }}
                      className={cn(
                        "shrink-0 cursor-pointer touch-manipulation px-4 py-2 text-body-sm font-medium whitespace-nowrap transition-colors duration-200",
                        isActive
                          ? "bg-surface text-text-primary shadow-xs"
                          : "text-text-secondary hover:text-text-primary",
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            }
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {visibleProjects.map((property, idx) => (
            <Reveal key={property.id} delayMs={staggerDelay(idx, 70)} className="flex">
              <Link
                href={property.href}
                onClick={() =>
                  trackEvent("property_card_click", {
                    propertyId: property.id,
                    propertyName: property.name,
                  })
                }
                className="group relative flex aspect-square max-h-140 w-full flex-col justify-between overflow-hidden bg-surface-dark p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
              >
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={cn(
                    "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                    property.imageClass ?? "object-center",
                  )}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/45 via-black/15 to-black/85"
                />

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="inline-flex bg-black/45 px-4 py-2 text-body-sm font-normal text-text-inverse backdrop-blur-xs">
                    {property.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-surface/95 px-3 py-1.5 text-xs font-medium text-text-primary opacity-100 transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                    View Details
                    <img
                      src="/images/brand/arrow-up-right.svg"
                      alt=""
                      aria-hidden="true"
                      width={14}
                      height={14}
                      className="size-3.5"
                    />
                  </span>
                </div>

                <div className="relative z-10 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <div className="flex flex-col gap-1">
                    <Heading as="h3" size="lg" className="font-medium text-text-inverse">
                      {property.name}
                    </Heading>
                    <p className="text-body-md text-text-onDarkMuted">{property.location}</p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-0.5 text-right">
                    <p className="font-display text-[clamp(1.375rem,1.8vw,1.75rem)] leading-tight font-medium text-text-inverse">
                      {property.price}
                    </p>
                    <p className="text-body-sm text-text-onDarkMuted">Starting Price</p>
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
