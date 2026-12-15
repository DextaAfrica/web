import type { ReactNode } from "react";
import Image from "next/image";
import { Container, Eyebrow, Heading, Text } from "@/components/ui";

export interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  action?: ReactNode | undefined;
}

/**
 * Standardized inner-page dark hero matching the Dexta Africa design system.
 */
export function PageHero({ eyebrow, title, description, action }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[min(72dvh,640px)] items-center overflow-hidden bg-surface-dark py-24 text-text-inverse sm:py-32 lg:py-36">
      <Image
        src="/images/inspection/africa-dot-map.png"
        alt=""
        aria-hidden="true"
        width={506}
        height={463}
        priority
        className="pointer-events-none absolute top-1/2 left-1/2 h-70 w-auto -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.07] select-none sm:h-95 lg:h-115.75"
      />

      <Container size="md" className="relative z-10 flex flex-col items-center text-center">
        <Eyebrow className="animate-hero-in">{eyebrow}</Eyebrow>

        <Heading
          as="h1"
          size="hero"
          style={{ animationDelay: "80ms" }}
          className="animate-hero-in mt-4 text-text-inverse"
        >
          {title}
        </Heading>

        <Text
          style={{ animationDelay: "140ms" }}
          variant="lead"
          className="animate-hero-in mt-5 max-w-xl text-text-onDarkMuted"
        >
          {description}
        </Text>

        {action && (
          <div
            style={{ animationDelay: "200ms" }}
            className="animate-hero-in mt-8 w-full sm:mt-10 sm:w-auto"
          >
            {action}
          </div>
        )}
      </Container>
    </section>
  );
}
