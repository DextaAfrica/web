"use client";

import { useState } from "react";
import Link from "next/link";
import { Container, Heading, Reveal, Text } from "@/components/ui";
import { HOME_FAQS } from "../data";

export function HomeFaq() {
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-border-subtle bg-background py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4">
            <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
              FAQ
            </span>
            <Heading as="h2" size="xl" className="font-normal">
              Frequently Asked
              <br />
              Questions.
            </Heading>
            <Text variant="body" className="mt-1 max-w-sm">
              Clear answers on how Dexta Africa develops, verifies, and delivers residential and
              investment properties.
            </Text>
            <Link
              href="/book-inspection"
              className="group mt-2 inline-flex w-fit items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
            >
              <span>Speak to an Advisor</span>
              <img
                src="/images/brand/arrow-up-right.svg"
                alt=""
                aria-hidden="true"
                width={22}
                height={22}
                className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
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
                    onClick={() => setOpenId(isOpen ? null : item.id)}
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
    </section>
  );
}
