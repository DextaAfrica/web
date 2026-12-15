"use client";

import { useState } from "react";
import { ActionLink, Container, Eyebrow, Heading, Reveal, Section, Text } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { ROUTES } from "@/lib/routes";
import { HOME_FAQS } from "../data";

export function HomeFaq() {
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);

  return (
    <Section id="faq" surface="white" spacing="lg" bordered className="scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <Heading as="h2" size="xl" className="font-normal">
              Frequently Asked
              <br />
              Questions.
            </Heading>
            <Text variant="body" className="mt-1 max-w-sm">
              Clear answers on how Dexta Africa develops, verifies, and delivers residential and
              investment properties.
            </Text>
            <ActionLink href={ROUTES.BOOK_INSPECTION} className="mt-2">
              Speak to an Advisor
            </ActionLink>
          </Reveal>

          <Reveal delayMs={100} className="border-b border-border-subtle lg:col-span-8">
            {HOME_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border-t border-border-subtle transition-colors duration-200 ${
                    isOpen ? "bg-surface-muted/40" : "hover:bg-surface-muted/40"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      const nextOpen = isOpen ? null : item.id;
                      setOpenId(nextOpen);
                      trackEvent("faq_toggle", { faqId: item.id, expanded: nextOpen !== null });
                    }}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-6 text-left sm:px-6"
                  >
                    <span className="font-display text-heading-sm font-medium text-text-primary transition-colors group-hover:text-brand-primary">
                      {item.question}
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center">
                      <img
                        src={isOpen ? "/images/home/icon-minus.svg" : "/images/home/icon-plus.svg"}
                        alt=""
                        aria-hidden="true"
                        width={24}
                        height={24}
                        className="size-6"
                      />
                    </span>
                  </button>

                  <div
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden px-4 sm:px-6">
                      <Text variant="body" className="max-w-180 pb-6 leading-relaxed">
                        {item.answer}
                      </Text>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
