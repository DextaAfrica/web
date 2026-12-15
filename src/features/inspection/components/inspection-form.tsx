"use client";

import { useActionState, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button, Field, Heading, Input, Select, Text, Textarea } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { formatDate } from "@/lib/format";
import { submitInspectionAction } from "../actions";
import { INSPECTION_ATTENDEE_COUNTS, INSPECTION_PROJECTS, INSPECTION_TIME_SLOTS } from "../config";

export function InspectionForm() {
  const searchParams = useSearchParams();
  const requestedProject = searchParams.get("project") ?? "";
  const validInitialProject = INSPECTION_PROJECTS.some((item) => item.value === requestedProject)
    ? requestedProject
    : "";

  const [formKey, setFormKey] = useState(0);
  const [dismissedSuccess, setDismissedSuccess] = useState(false);
  const [state, action, isPending] = useActionState(submitInspectionAction, null);

  const errors = state && !state.ok ? state.fieldErrors : undefined;
  const showSuccess = Boolean(state?.ok && !dismissedSuccess);

  useEffect(() => {
    if (state?.ok) {
      trackEvent("inspection_form_submit", {
        project: state.data.projectLabel,
      });
    }
  }, [state]);

  if (showSuccess && state?.ok) {
    return (
      <div className="bg-surface-muted p-6 sm:p-10 lg:p-12">
        <div
          role="status"
          className="animate-hero-in flex flex-col items-start gap-6 border border-border-subtle bg-surface p-6 sm:p-8"
        >
          <span className="inline-flex size-11 items-center justify-center bg-status-success/10 text-status-success">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>

          <div className="flex flex-col gap-2">
            <Heading as="h3" size="sm" className="font-medium">
              Inspection Request Confirmed
            </Heading>
            <Text variant="body">Our team will contact you shortly to finalize your visit.</Text>
          </div>

          <dl className="grid w-full grid-cols-1 gap-4 border-t border-b border-border-subtle py-4 sm:grid-cols-2">
            <div>
              <dt className="text-caption font-medium text-text-muted uppercase">Reference</dt>
              <dd className="mt-1 font-mono text-body-sm font-medium text-text-primary">
                {state.data.referenceId}
              </dd>
            </div>
            <div>
              <dt className="text-caption font-medium text-text-muted uppercase">Project</dt>
              <dd className="mt-1 text-body-sm font-medium text-text-primary">
                {state.data.projectLabel}
              </dd>
            </div>
            <div>
              <dt className="text-caption font-medium text-text-muted uppercase">Date</dt>
              <dd className="mt-1 text-body-sm font-medium text-text-primary">
                {formatDate(state.data.preferredDate)}
              </dd>
            </div>
            <div>
              <dt className="text-caption font-medium text-text-muted uppercase">Time</dt>
              <dd className="mt-1 text-body-sm font-medium text-text-primary">
                {state.data.preferredTimeLabel}
              </dd>
            </div>
          </dl>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDismissedSuccess(true);
              setFormKey((k) => k + 1);
            }}
          >
            Book another inspection
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-muted p-5 sm:p-8 lg:p-12">
      <form
        key={formKey}
        action={(formData) => {
          setDismissedSuccess(false);
          action(formData);
        }}
        noValidate
        className="flex flex-col gap-6"
      >
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="flex flex-col gap-5 sm:gap-6">
          <span className="text-caption font-medium tracking-[1.12px] text-text-secondary uppercase">
            Inspection Details
          </span>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <Field label="Select a Project" required error={errors?.project}>
              {(a11y) => (
                <Select {...a11y} name="project" defaultValue={validInitialProject} required>
                  <option value="" disabled>
                    Select Project
                  </option>
                  {INSPECTION_PROJECTS.map((project) => (
                    <option key={project.value} value={project.value}>
                      {project.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>

            <Field label="Preferred Date" required error={errors?.preferredDate}>
              {(a11y) => (
                <Input
                  {...a11y}
                  type="date"
                  name="preferredDate"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              )}
            </Field>

            <Field label="Preferred Time" required error={errors?.preferredTime}>
              {(a11y) => (
                <Select {...a11y} name="preferredTime" defaultValue="" required>
                  <option value="" disabled>
                    Time
                  </option>
                  {INSPECTION_TIME_SLOTS.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>

            <Field label="Number of People Attending" required error={errors?.attendees}>
              {(a11y) => (
                <Select {...a11y} name="attendees" defaultValue="" required>
                  <option value="" disabled>
                    Number
                  </option>
                  {INSPECTION_ATTENDEE_COUNTS.map((count) => (
                    <option key={count.value} value={count.value}>
                      {count.label}
                    </option>
                  ))}
                </Select>
              )}
            </Field>
          </div>
        </div>

        <hr className="border-border-subtle" />

        <div className="flex flex-col gap-5 sm:gap-6">
          <span className="text-caption font-medium tracking-[1.12px] text-text-secondary uppercase">
            Your Details
          </span>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <Field label="Full Name" required error={errors?.fullName}>
              {(a11y) => (
                <Input {...a11y} name="fullName" autoComplete="name" placeholder="Name" required />
              )}
            </Field>

            <Field label="Email Address" required error={errors?.email}>
              {(a11y) => (
                <Input
                  {...a11y}
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Email"
                  required
                />
              )}
            </Field>
          </div>

          <Field label="Phone Number" required error={errors?.phone}>
            {(a11y) => (
              <Input
                {...a11y}
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="Enter your phone number"
                required
              />
            )}
          </Field>

          <Field label="Additional Message (Optional)" error={errors?.message}>
            {(a11y) => <Textarea {...a11y} name="message" placeholder="Optional" rows={5} />}
          </Field>
        </div>

        {state && !state.ok && (
          <div
            role="alert"
            className="border border-status-danger/30 bg-status-danger/10 px-4 py-3 text-body-sm text-status-danger"
          >
            {state.error}
          </div>
        )}

        <div className="flex flex-col gap-3 sm:gap-4">
          <Button type="submit" size="lg" fullWidth isLoading={isPending}>
            Request Inspection
          </Button>
          <Text as="p" variant="small">
            Our team will contact you to confirm your inspection date and time.
          </Text>
        </div>
      </form>
    </div>
  );
}
