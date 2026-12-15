"use client";

import Image from "next/image";
import Link from "next/link";
import { ActionLink, Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import { INSIGHT_ARTICLES } from "../data";

export function HomeInsights() {
  return (
    <Section id="insights" surface="white" spacing="md" className="scroll-mt-24">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <Eyebrow>Insights</Eyebrow>
              <Heading as="h2" size="xl" className="font-normal">
                Make Better Property Decisions.
              </Heading>
              <Text variant="lead" className="max-w-140">
                Stay informed with the latest property news, industry updates, events and media
                shaping the real estate landscape.
              </Text>
            </div>

            <ActionLink
              href={ROUTES.INSIGHTS}
              onClick={() =>
                trackEvent("cta_click", { location: "home_insights", label: "View all insights" })
              }
              className="shrink-0"
            >
              View all insights
            </ActionLink>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {INSIGHT_ARTICLES.map((article, idx) => (
            <Reveal key={article.id} delayMs={idx * 90} className="flex">
              <Link
                href={article.href}
                onClick={() =>
                  trackEvent("cta_click", { location: "home_insights", label: article.title })
                }
                className="group flex flex-1 flex-col border border-transparent bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-subtle"
              >
                <div className="relative h-64 w-full overflow-hidden bg-surface-subtle sm:h-79">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 421px"
                    className={cn(
                      "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                      article.imageClass ?? "object-center",
                    )}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-8">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-caption font-medium tracking-[1.12px] uppercase">
                      <span className="text-brand-primary">{article.category}</span>
                      <span aria-hidden="true" className="text-text-muted">
                        ·
                      </span>
                      <span className="text-text-secondary">{article.readTime}</span>
                    </div>

                    <Heading as="h3" size="sm" className="font-medium text-text-primary">
                      {article.title}
                    </Heading>

                    <Text variant="small" className="line-clamp-2">
                      {article.excerpt}
                    </Text>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-4">
                    <Text as="span" variant="small">
                      {article.author} &nbsp;·&nbsp; {article.date}
                    </Text>
                    <img
                      src="/images/home/arrow-insight.svg"
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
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
