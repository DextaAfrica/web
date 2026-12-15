"use client";

import { useActionState, useEffect, useState } from "react";
import {
  ActionLink,
  Button,
  Container,
  Eyebrow,
  Field,
  Heading,
  Input,
  Reveal,
  Section,
  Select,
  Text,
  Textarea,
} from "@/components/ui";
import { INSPECTION_CONTACT } from "@/features/inspection/config";
import { trackEvent } from "@/lib/analytics";
import { ROUTES } from "@/lib/routes";
import { submitContactAction } from "../actions";
import { CONTACT_TOPICS } from "../schema";

export function ContactSection() {
  const [formKey, setFormKey] = useState(0);
  const [dismissedSuccess, setDismissedSuccess] = useState(false);
  const [state, action, isPending] = useActionState(submitContactAction, null);

  const errors = state && !state.ok ? state.fieldErrors : undefined;
  const showSuccess = Boolean(state?.ok && !dismissedSuccess);

  useEffect(() => {
    if (state?.ok) {
      trackEvent("cta_click", {
        location: "contact_form",
        label: state.data.topicLabel,
      });
    }
  }, [state]);

  return (
    <Section id="contact-details" surface="white" spacing="md" className="scroll-mt-24">
      <Container>
        {/* 3-Column Direct Contact Channels matching Figma 2750:3215 */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="flex flex-col justify-between gap-6 border border-border-subtle bg-surface-muted p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <img
                  src="/images/inspection/icon-call-log.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />
                <div className="flex flex-col gap-1.5">
                  <Heading as="h2" size="sm" className="font-medium">
                    Call &amp; WhatsApp
                  </Heading>
                  <p className="text-body-md text-text-primary">
                    {INSPECTION_CONTACT.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 border-t border-border-subtle pt-4">
                <ActionLink
                  href={INSPECTION_CONTACT.phoneHref}
                  external
                  onClick={() => trackEvent("contact_channel_click", { channel: "phone" })}
                >
                  Call
                </ActionLink>
                <ActionLink
                  href={INSPECTION_CONTACT.whatsappHref}
                  external
                  onClick={() => trackEvent("contact_channel_click", { channel: "whatsapp" })}
                >
                  WhatsApp
                </ActionLink>
              </div>
            </article>

            <article className="flex flex-col justify-between gap-6 border border-border-subtle bg-surface-muted p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <img
                  src="/images/inspection/icon-mail-asterisk.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />
                <div className="flex flex-col gap-1.5">
                  <Heading as="h2" size="sm" className="font-medium">
                    Email
                  </Heading>
                  <p className="text-body-md text-text-primary">{INSPECTION_CONTACT.email}</p>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <ActionLink
                  href={INSPECTION_CONTACT.emailHref}
                  external
                  onClick={() => trackEvent("contact_channel_click", { channel: "email" })}
                >
                  Send an email
                </ActionLink>
              </div>
            </article>

            <article className="flex flex-col justify-between gap-6 border border-border-subtle bg-surface-muted p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <img
                  src="/images/inspection/icon-account-balance.svg"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="mt-0.5 size-6 shrink-0"
                />
                <div className="flex flex-col gap-1.5">
                  <Heading as="h2" size="sm" className="font-medium">
                    Visit Us
                  </Heading>
                  <p className="text-body-sm leading-relaxed text-text-secondary">
                    House 6a, Block 28, Road 14, Garba Mohammed Lawal Ave, Lekki Peninsula II,
                    Lagos, Nigeria
                  </p>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <ActionLink href={ROUTES.BOOK_INSPECTION}>Schedule a visit</ActionLink>
              </div>
            </article>
          </div>
        </Reveal>

        {/* Direct Inquiry Form */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-border-subtle pt-14 lg:mt-20 lg:grid-cols-12 lg:gap-12 lg:pt-16">
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <Eyebrow>Send a Message</Eyebrow>
            <Heading as="h2" size="xl" className="font-normal">
              Speak Directly With Our Advisory Team.
            </Heading>
            <Text variant="lead">
              Share what you&apos;re looking for—from floor plans and payment schedules to title
              documentation—and an advisor will respond promptly.
            </Text>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            {showSuccess && state?.ok ? (
              <div className="bg-surface-muted p-6 sm:p-10">
                <div
                  role="status"
                  className="animate-hero-in flex flex-col items-start gap-6 border border-border-subtle bg-surface p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-2">
                    <Eyebrow>Message Received</Eyebrow>
                    <Heading as="h3" size="sm" className="font-medium">
                      Thank you, {state.data.fullName}.
                    </Heading>
                    <Text variant="body">
                      Our team has logged your {state.data.topicLabel.toLowerCase()} inquiry under
                      reference{" "}
                      <span className="font-mono font-medium">{state.data.referenceId}</span> and
                      will reply to {state.data.email}.
                    </Text>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setDismissedSuccess(true);
                      setFormKey((k) => k + 1);
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-surface-muted p-6 sm:p-10">
                <form
                  key={formKey}
                  action={(formData) => {
                    setDismissedSuccess(false);
                    action(formData);
                  }}
                  noValidate
                  className="flex flex-col gap-6"
                >
                  <Field label="Inquiry Topic" required error={errors?.topic}>
                    {(a11yProps) => (
                      <Select {...a11yProps} name="topic" defaultValue="property-enquiry">
                        {CONTACT_TOPICS.map((topic) => (
                          <option key={topic.value} value={topic.value}>
                            {topic.label}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Field label="Full Name" required error={errors?.fullName}>
                      {(a11yProps) => (
                        <Input
                          {...a11yProps}
                          name="fullName"
                          placeholder="Your full name"
                          autoComplete="name"
                        />
                      )}
                    </Field>

                    <Field label="Email Address" required error={errors?.email}>
                      {(a11yProps) => (
                        <Input
                          {...a11yProps}
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          autoComplete="email"
                        />
                      )}
                    </Field>
                  </div>

                  <Field label="Phone Number" required error={errors?.phone}>
                    {(a11yProps) => (
                      <Input
                        {...a11yProps}
                        name="phone"
                        type="tel"
                        placeholder="+234 800 000 0000"
                        autoComplete="tel"
                      />
                    )}
                  </Field>

                  <Field label="Message" required error={errors?.message}>
                    {(a11yProps) => (
                      <Textarea
                        {...a11yProps}
                        name="message"
                        rows={4}
                        placeholder="Tell us how we can assist you..."
                      />
                    )}
                  </Field>

                  {state && !state.ok && state.formError && (
                    <p role="alert" className="text-body-sm font-medium text-status-danger">
                      {state.formError}
                    </p>
                  )}

                  <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-fit">
                    {isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
