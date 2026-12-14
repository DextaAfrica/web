import Link from "next/link";
import { buttonVariants, Container, Heading, Text } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center bg-background py-16">
      <Container size="sm" className="flex flex-col items-start gap-4">
        <Heading as="h1" size="xl">
          404 — Page not found
        </Heading>
        <Text variant="lead">The requested page could not be found.</Text>
        <Link href="/" className={buttonVariants({ variant: "primary" })}>
          Return home
        </Link>
      </Container>
    </main>
  );
}
