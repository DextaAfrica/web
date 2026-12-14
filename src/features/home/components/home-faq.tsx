"use client";

import { useState } from "react";
import { Container, Heading, Reveal, Text } from "@/components/ui";
import { HOME_FAQS } from "../data";

export function HomeFaq() {
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);

  return (
    <section id="faq" className="scroll-mt-20 bg-background pt-20 md:pt-28 lg:pt-32">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-6">
          <Reveal className="flex flex-col gap-4 lg:col-span-4">
            <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
              FAQ
            </span>
            <Heading as="h2" size="xl" className="font-normal">
              Frequently Asked
              <br />
              Questions.
            </Heading>
          </Reveal>

          <Reveal delayMs={100} className="border-b border-border-subtle lg:col-span-8">
            {HOME_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-t border-border-subtle">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-heading-sm font-medium text-text-primary transition-colors group-hover:text-brand-primary">
                      {item.question}
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center transition-transform duration-250">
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
                    <div className="overflow-hidden">
                      <Text variant="lead" className="max-w-180 pb-7">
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
    </section>
  );
}
