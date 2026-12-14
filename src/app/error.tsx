"use client";

import { useEffect } from "react";
import { Button, Container, Heading, Text } from "@/components/ui";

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
    <main className="flex min-h-dvh items-center bg-background py-16">
      <Container size="sm" className="flex flex-col items-start gap-4">
        <Heading as="h1" size="xl">
          Something went wrong
        </Heading>
        <Text variant="lead">An unexpected error occurred.</Text>
        <Button onClick={reset}>Try again</Button>
      </Container>
    </main>
  );
}
