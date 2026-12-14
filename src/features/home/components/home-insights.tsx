import Image from "next/image";
import Link from "next/link";
import { Container, Heading, Reveal, Text } from "@/components/ui";
import { INSIGHT_ARTICLES } from "../data";

export function HomeInsights() {
  return (
    <section id="insights" className="scroll-mt-24 bg-background py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-4">
              <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
                Insights
              </span>
              <Heading as="h2" size="xl" className="font-normal">
                Make Better Property Decisions.
              </Heading>
              <Text variant="lead" className="max-w-140">
                Stay informed with the latest property news, industry updates, events and media
                shaping the real estate landscape.
              </Text>
            </div>

            <Link
              href="/book-inspection"
              className="group inline-flex shrink-0 items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
            >
              <span>View all insights</span>
              <img
                src="/images/brand/arrow-up-right.svg"
                alt=""
                aria-hidden="true"
                width={22}
                height={22}
                className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {INSIGHT_ARTICLES.map((article, idx) => (
            <Reveal key={article.id} delayMs={idx * 90} className="flex">
              <Link
                href={article.href}
                className="group flex flex-1 flex-col border border-transparent bg-surface-muted transition-all duration-300 hover:-translate-y-1 hover:border-border-subtle"
              >
                <div className="relative h-64 w-full overflow-hidden bg-surface-subtle sm:h-79">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 421px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-8">
                  <div className="flex flex-col gap-4">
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
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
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
    </section>
  );
}
