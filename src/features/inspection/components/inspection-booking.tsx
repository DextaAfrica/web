import { Container, Heading, Reveal, Text } from "@/components/ui";
import { INSPECTION_CONTACT } from "../config";
import { InspectionForm } from "./inspection-form";

export function InspectionBooking() {
  return (
    <section
      id="plan-visit"
      className="scroll-mt-24 border-b border-border-subtle bg-background py-20 md:py-28"
    >
      <Container>
        <div
          id="inspection-form"
          className="grid scroll-mt-28 grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <Reveal className="flex flex-col lg:sticky lg:top-28 lg:col-span-5">
            <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
              Plan your visit
            </span>

            <Heading as="h2" size="xl" className="mt-4 font-normal">
              Your Next Step Starts Here.
            </Heading>

            <Text variant="lead" className="mt-6 max-w-104">
              Choose a development you&apos;d like to explore, and let our team help arrange a
              convenient time to visit.
            </Text>

            <div className="mt-10 flex flex-col gap-2 sm:mt-12">
              <Heading as="h3" size="sm" className="font-medium">
                What Happens Next
              </Heading>
              <Text variant="body" className="max-w-104">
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
                    className="font-display text-heading-sm font-medium text-text-primary transition-colors hover:text-brand-primary"
                  >
                    {INSPECTION_CONTACT.phoneDisplay}
                  </a>
                  <div className="mt-2 flex items-center gap-6">
                    <a
                      href={INSPECTION_CONTACT.phoneHref}
                      className="group inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                    >
                      <span>Call</span>
                      <img
                        src="/images/brand/arrow-up-right.svg"
                        alt=""
                        aria-hidden="true"
                        width={22}
                        height={22}
                        className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                    <a
                      href={INSPECTION_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                    >
                      <span>WhatsApp</span>
                      <img
                        src="/images/brand/arrow-up-right.svg"
                        alt=""
                        aria-hidden="true"
                        width={22}
                        height={22}
                        className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                    className="font-display text-heading-sm font-medium text-text-primary transition-colors hover:text-brand-primary"
                  >
                    {INSPECTION_CONTACT.email}
                  </a>
                  <div className="mt-2">
                    <a
                      href={INSPECTION_CONTACT.emailHref}
                      className="group inline-flex items-center gap-0.5 text-body-md font-medium text-brand-primary hover:underline"
                    >
                      <span>Send an email</span>
                      <img
                        src="/images/brand/arrow-up-right.svg"
                        alt=""
                        aria-hidden="true"
                        width={22}
                        height={22}
                        className="size-5.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <InspectionForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
