import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { LEAD_INSIGHT, SECONDARY_INSIGHTS } from "../data";

export function InsightsFeatured() {
  return (
    <Section surface="white" spacing="md" className="pt-12 sm:pt-16 lg:pt-20">
      <Container>
        <div className="animate-hero-in mb-10 flex flex-col gap-4 border-b border-border-subtle pb-10 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Insights</Eyebrow>
            <Heading as="h1" size="hero" className="mt-4">
              Make Better
              <br />
              Property Decisions.
            </Heading>
          </div>
          <Text variant="lead" className="max-w-md">
            Real estate guides, infrastructure intelligence, and legal perspectives shaping property
            ownership across Nigeria.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Lead Editorial Story */}
          <Reveal className="flex lg:col-span-7">
            <Link
              href={LEAD_INSIGHT.href}
              className="group flex w-full flex-col justify-between border border-border-subtle bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
            >
              <div className="relative aspect-16/10 w-full overflow-hidden bg-surface-subtle">
                <Image
                  src={LEAD_INSIGHT.image}
                  alt={LEAD_INSIGHT.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={cn(
                    "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                    LEAD_INSIGHT.imageClass ?? "object-center",
                  )}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <Eyebrow>{LEAD_INSIGHT.category}</Eyebrow>
                    <span className="text-body-sm text-text-muted">•</span>
                    <span className="text-body-sm text-text-muted">{LEAD_INSIGHT.readTime}</span>
                  </div>

                  <Heading
                    as="h2"
                    size="lg"
                    className="font-medium transition-colors group-hover:text-brand-primary"
                  >
                    {LEAD_INSIGHT.title}
                  </Heading>

                  <Text variant="lead" className="text-text-secondary">
                    {LEAD_INSIGHT.excerpt}
                  </Text>
                </div>

                <div className="flex items-center justify-between border-t border-border-subtle pt-4 text-body-sm text-text-secondary">
                  <span>
                    {LEAD_INSIGHT.author} • {LEAD_INSIGHT.date}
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

          {/* Secondary Stacked Stories */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {SECONDARY_INSIGHTS.map((article, idx) => (
              <Reveal key={article.id} delayMs={(idx + 1) * 90} className="flex flex-1">
                <Link
                  href={article.href}
                  className="group flex w-full flex-col border border-border-subtle bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden bg-surface-subtle">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className={cn(
                        "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                        article.imageClass ?? "object-center",
                      )}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3">
                        <Eyebrow>{article.category}</Eyebrow>
                        <span className="text-body-sm text-text-muted">•</span>
                        <span className="text-body-sm text-text-muted">{article.readTime}</span>
                      </div>
                      <Heading
                        as="h3"
                        size="sm"
                        className="font-medium transition-colors group-hover:text-brand-primary"
                      >
                        {article.title}
                      </Heading>
                    </div>

                    <div className="flex items-center justify-between border-t border-border-subtle pt-3 text-body-sm text-text-secondary">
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
