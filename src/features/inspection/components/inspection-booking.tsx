import { Container, Heading, Text } from "@/components/ui";
import { INSPECTION_CONTACT } from "../config";
import { InspectionForm } from "./inspection-form";

export function InspectionBooking() {
  return (
    <section id="plan-visit" className="scroll-mt-20 bg-background pt-20 md:pt-28 lg:pt-32">
      <Container>
        <div
          id="inspection-form"
          className="grid scroll-mt-24 grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="flex flex-col lg:col-span-5">
            <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
              Plan your visit
            </span>

            <Heading as="h2" size="xl" className="mt-4 font-normal">
              Your Next Step Starts Here.
            </Heading>

            <Text variant="lead" className="mt-6 max-w-[416px]">
              Choose a development you&apos;d like to explore, and let our team help arrange a
              convenient time to visit.
            </Text>

            <div className="mt-12 flex flex-col gap-2">
              <Heading as="h3" size="sm" className="font-medium">
                What Happens Next
              </Heading>
              <Text variant="body" className="max-w-[416px]">
                Our team will review your request and contact you to confirm your inspection date
                and time.
              </Text>
            </div>

            <div className="mt-8 divide-y divide-border-subtle border-t border-b border-border-subtle">
              <div className="flex items-start gap-4 py-6">
                <img
                  src="/images/inspection/icon-call-log.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />

                <div className="flex flex-col gap-1">
                  <Text as="span" variant="small">
                    Call &amp; WhatsApp
                  </Text>
                  <a
                    href={INSPECTION_CONTACT.phoneHref}
                    className="font-display text-heading-sm font-medium text-text-primary hover:underline"
                  >
                    {INSPECTION_CONTACT.phoneDisplay}
                  </a>
                  <div className="mt-2 flex items-center gap-6">
                    <a
                      href={INSPECTION_CONTACT.phoneHref}
                      className="inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                    >
                      <span>Call</span>
                      <img
                        src="/images/brand/arrow-up-right.svg"
                        alt=""
                        aria-hidden="true"
                        width={22}
                        height={22}
                        className="size-[22px]"
                      />
                    </a>
                    <a
                      href={INSPECTION_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                    >
                      <span>WhatsApp</span>
                      <img
                        src="/images/brand/arrow-up-right.svg"
                        alt=""
                        aria-hidden="true"
                        width={22}
                        height={22}
                        className="size-[22px]"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <img
                  src="/images/inspection/icon-mail-asterisk.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />

                <div className="flex flex-col gap-1">
                  <Text as="span" variant="small">
                    Email
                  </Text>
                  <a
                    href={INSPECTION_CONTACT.emailHref}
                    className="font-display text-heading-sm font-medium text-text-primary hover:underline"
                  >
                    {INSPECTION_CONTACT.email}
                  </a>
                  <div className="mt-2">
                    <a
                      href={INSPECTION_CONTACT.emailHref}
                      className="inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                    >
                      <span>Send an email</span>
                      <img
                        src="/images/brand/arrow-up-right.svg"
                        alt=""
                        aria-hidden="true"
                        width={22}
                        height={22}
                        className="size-[22px]"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InspectionForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
