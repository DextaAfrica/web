"use client";

import { useEffect } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { Button, Container, Eyebrow, Heading, Section, Text } from "@/components/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell showClosingCta={false}>
      <Section surface="white" spacing="lg">
        <Container size="sm" className="flex flex-col items-start gap-4">
          <Eyebrow>Unexpected Error</Eyebrow>
          <Heading as="h1" size="xl" className="font-normal">
            Something went wrong.
          </Heading>
          <Text variant="lead">
            An unexpected error occurred while rendering this page. Please try again.
          </Text>
          <Button onClick={reset} className="mt-2">
            Try again
          </Button>
        </Container>
      </Section>
    </PageShell>
  );
}
