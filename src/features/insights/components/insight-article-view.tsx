import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Heading, Reveal, Section, SectionHeader, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { ROUTES } from "@/lib/routes";
import type { EditorialArticle } from "../data";
import { ArticleShareRow } from "./article-share-row";

export function InsightArticleView({
  article,
  related,
}: {
  article: EditorialArticle;
  related: EditorialArticle[];
}) {
  const coverImage = article.heroImage ?? article.image;

  return (
    <>
      <Section surface="white" spacing="md" className="pt-10 sm:pt-14">
        <Container>
          <div className="animate-hero-in flex flex-col gap-4">
            <Link
              href={ROUTES.INSIGHTS}
              className="group inline-flex w-fit items-center gap-1.5 text-body-md font-medium text-brand-primary transition-colors hover:underline"
            >
              <img
                src="/images/home/icon-arrow-left.svg"
                alt=""
                aria-hidden="true"
                width={18}
                height={18}
                className="size-4.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              Back to Insights
            </Link>

            <Eyebrow className="mt-4">{article.category}</Eyebrow>

            <Heading as="h1" size="hero" className="max-w-5xl">
              {article.title}
            </Heading>

            <p className="mt-1 text-body-sm text-text-secondary">
              {article.author} &nbsp;·&nbsp; {article.date} &nbsp;·&nbsp; {article.readTime}
            </p>

            <div className="mt-1">
              <ArticleShareRow title={article.title} />
            </div>
          </div>

          <div
            style={{ animationDelay: "120ms" }}
            className="animate-hero-in relative mt-10 aspect-16/9 w-full overflow-hidden bg-surface-subtle sm:mt-12 lg:h-152"
          >
            <Image
              src={coverImage}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className={cn("object-cover", article.imageClass ?? "object-center")}
            />
          </div>

          {/* 720px Editorial Reading Column matching Figma 3124:6339 */}
          <article className="mx-auto mt-14 flex max-w-180 flex-col gap-12 sm:mt-20">
            {article.sections.map((section, idx) => (
              <div key={idx} className="flex flex-col gap-5">
                {section.heading && (
                  <Heading as="h2" size="lg" className="font-normal">
                    {section.heading}
                  </Heading>
                )}

                {section.paragraphs.map((paragraph, pIdx) => (
                  <Text
                    key={pIdx}
                    variant="lead"
                    className="text-[1.125rem] leading-[1.65] text-text-primary sm:text-[1.25rem]"
                  >
                    {paragraph}
                  </Text>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="my-2 flex flex-col gap-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-4">
                        <span
                          aria-hidden="true"
                          className="mt-3 size-1.5 shrink-0 bg-brand-primary"
                        />
                        <span className="text-[1.125rem] leading-[1.65] text-text-primary sm:text-[1.25rem]">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.pullQuote && (
                  <blockquote className="my-4 flex gap-6 sm:gap-8">
                    <span
                      className="w-0.5 shrink-0 self-stretch bg-brand-primary"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-4">
                      <p className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.31] tracking-[-0.005em] text-text-primary">
                        {section.pullQuote.quote}
                      </p>
                      <footer className="text-body-sm text-text-secondary">
                        {section.pullQuote.attribution}
                      </footer>
                    </div>
                  </blockquote>
                )}
              </div>
            ))}
          </article>
        </Container>
      </Section>

      {/* More Insights */}
      <Section surface="white" spacing="md" bordered>
        <Container>
          <Reveal>
            <SectionHeader eyebrow="More insights" title="More Insights" />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-14">
            {related.map((item, idx) => (
              <Reveal key={item.id} delayMs={staggerDelay(idx, 80)} className="flex">
                <Link
                  href={item.href}
                  className="group flex flex-1 flex-col border border-border-subtle bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-surface-subtle sm:h-72">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={cn(
                        "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                        item.imageClass ?? "object-center",
                      )}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-caption">
                        <span className="font-medium text-brand-primary uppercase">
                          {item.category}
                        </span>
                        <span className="text-text-muted">·</span>
                        <span className="text-text-secondary uppercase">{item.readTime}</span>
                      </div>
                      <Heading
                        as="h3"
                        size="sm"
                        className="font-medium transition-colors group-hover:text-brand-primary"
                      >
                        {item.title}
                      </Heading>
                    </div>

                    <div className="flex items-center justify-between text-body-sm text-text-secondary">
                      <span>
                        {item.author} &nbsp;·&nbsp; {item.date}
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
        </Container>
      </Section>
    </>
  );
}
