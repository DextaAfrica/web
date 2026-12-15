import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow, Heading, Reveal, Section, SectionHeader, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { ROUTES } from "@/lib/routes";
import type { EditorialArticle } from "../data";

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
              className="inline-flex w-fit items-center gap-2 text-body-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              <img
                src="/images/home/icon-arrow-left.svg"
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                className="size-4"
              />
              Back to Insights
            </Link>

            <div className="mt-2 flex items-center gap-3">
              <Eyebrow>{article.category}</Eyebrow>
              <span className="text-body-sm text-text-muted">•</span>
              <span className="text-body-sm text-text-muted">{article.readTime}</span>
            </div>

            <Heading as="h1" size="hero" className="max-w-5xl">
              {article.title}
            </Heading>

            <p className="mt-1 text-body-sm text-text-secondary">
              By <span className="font-medium text-text-primary">{article.author}</span> •{" "}
              {article.date}
            </p>
          </div>

          <div
            style={{ animationDelay: "120ms" }}
            className="animate-hero-in relative mt-8 aspect-16/9 w-full overflow-hidden bg-surface-subtle sm:mt-10 lg:h-152"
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

          {/* Editorial Body */}
          <article className="mx-auto mt-12 flex max-w-3xl flex-col gap-10 sm:mt-16">
            {article.sections.map((section, idx) => (
              <div key={idx} className="flex flex-col gap-4">
                {section.heading && (
                  <Heading as="h2" size="lg" className="font-medium">
                    {section.heading}
                  </Heading>
                )}
                {section.paragraphs.map((paragraph, pIdx) => (
                  <Text key={pIdx} variant="lead" className="leading-[1.7] text-text-secondary">
                    {paragraph}
                  </Text>
                ))}
              </div>
            ))}
          </article>
        </Container>
      </Section>

      {/* Related Articles */}
      <Section surface="white" spacing="md" bordered>
        <Container>
          <Reveal>
            <SectionHeader eyebrow="Continue Reading" title="Related Insights." />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-14">
            {related.map((item, idx) => (
              <Reveal key={item.id} delayMs={staggerDelay(idx, 80)} className="flex">
                <Link
                  href={item.href}
                  className="group flex flex-1 flex-col border border-border-subtle bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-strong"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-surface-subtle">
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

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="flex flex-col gap-2">
                      <Eyebrow>{item.category}</Eyebrow>
                      <Heading
                        as="h3"
                        size="sm"
                        className="font-medium transition-colors group-hover:text-brand-primary"
                      >
                        {item.title}
                      </Heading>
                    </div>
                    <span className="text-body-sm text-text-secondary">
                      {item.author} • {item.date}
                    </span>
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
