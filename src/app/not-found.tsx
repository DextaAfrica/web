import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { buttonVariants, Container, Eyebrow, Heading, Section, Text } from "@/components/ui";
import { ROUTES } from "@/lib/routes";

export default function NotFound() {
  return (
    <PageShell showClosingCta={false}>
      <Section surface="white" spacing="lg">
        <Container size="sm" className="flex flex-col items-start gap-4">
          <Eyebrow>404 Error</Eyebrow>
          <Heading as="h1" size="xl" className="font-normal">
            Page not found.
          </Heading>
          <Text variant="lead">
            The page you&apos;re looking for may have moved or is no longer available.
          </Text>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Link href={ROUTES.HOME} className={buttonVariants({ variant: "primary" })}>
              Return home
            </Link>
            <Link href={ROUTES.BOOK_INSPECTION} className={buttonVariants({ variant: "outline" })}>
              Book an Inspection
            </Link>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
