"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Heading, Reveal, Section, SectionHeader, Text } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { ARCHIVE_INSIGHTS, INSIGHT_CATEGORIES, WIDE_INSIGHTS, type InsightCategory } from "../data";

export function InsightsArchive() {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>("All");

  const filteredArchive =
    selectedCategory === "All"
      ? ARCHIVE_INSIGHTS
      : ARCHIVE_INSIGHTS.filter((article) => article.category === selectedCategory);

  return (
    <Section surface="white" spacing="md" bordered>
      <Container>
        {/* 2-Column Featured Deep Dives */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {WIDE_INSIGHTS.map((article, idx) => (
            <Reveal key={article.id} delayMs={staggerDelay(idx, 90)} className="flex">
              <Link
                href={article.href}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "insights_wide",
                    label: article.title,
                  })
                }
                className="group flex w-full flex-col border border-border-subtle bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-surface-subtle">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={cn(
                      "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                      article.imageClass ?? "object-center",
                    )}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <Eyebrow>{article.category}</Eyebrow>
                      <span className="text-body-sm text-text-muted">•</span>
                      <span className="text-body-sm text-text-muted">{article.readTime}</span>
                    </div>
                    <Heading
                      as="h3"
                      size="md"
                      className="font-medium transition-colors group-hover:text-brand-primary"
                    >
                      {article.title}
                    </Heading>
                    <Text variant="small">{article.excerpt}</Text>
                  </div>

                  <div className="flex items-center justify-between border-t border-border-subtle pt-4 text-body-sm text-text-secondary">
                    <span>
                      {article.author} • {article.date}
                    </span>
                    <img
                      src="/images/home/arrow-insight.svg"
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Filterable 3-Column Editorial Archive */}
        <div className="mt-16 border-t border-border-subtle pt-14 lg:mt-20 lg:pt-16">
          <Reveal>
            <SectionHeader
              eyebrow="Editorial Archive"
              title="All Articles & Perspectives."
              action={
                <div
                  role="tablist"
                  aria-label="Filter insights by category"
                  className="flex w-full flex-nowrap overflow-x-auto border border-border-subtle bg-surface-muted p-1 sm:inline-flex sm:w-auto sm:flex-wrap"
                >
                  {INSIGHT_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setSelectedCategory(category);
                          trackEvent("property_filter_change", { category });
                        }}
                        className={cn(
                          "shrink-0 cursor-pointer touch-manipulation px-4 py-2 text-body-sm font-medium whitespace-nowrap transition-colors duration-200",
                          isActive
                            ? "bg-surface text-text-primary shadow-xs"
                            : "text-text-secondary hover:text-text-primary",
                        )}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              }
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {filteredArchive.map((article, idx) => (
              <Reveal key={article.id} delayMs={staggerDelay(idx, 70)} className="flex">
                <Link
                  href={article.href}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "insights_archive",
                      label: article.title,
                    })
                  }
                  className="group flex flex-1 flex-col border border-border-subtle bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-surface-subtle sm:h-72">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 421px"
                      className={cn(
                        "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                        article.imageClass ?? "object-center",
                      )}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3 text-caption">
                        <span className="font-medium text-brand-primary uppercase">
                          {article.category}
                        </span>
                        <span className="text-text-muted">•</span>
                        <span className="text-text-muted">{article.readTime}</span>
                      </div>

                      <Heading
                        as="h3"
                        size="sm"
                        className="font-medium transition-colors group-hover:text-brand-primary"
                      >
                        {article.title}
                      </Heading>

                      <Text variant="small" className="line-clamp-2">
                        {article.excerpt}
                      </Text>
                    </div>

                    <div className="flex items-center justify-between border-t border-border-subtle pt-4 text-body-sm text-text-secondary">
                      <span>
                        {article.author} • {article.date}
                      </span>
                      <img
                        src="/images/home/arrow-insight.svg"
                        alt=""
                        aria-hidden="true"
                        width={18}
                        height={18}
                        className="size-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
