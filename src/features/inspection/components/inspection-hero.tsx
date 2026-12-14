import Image from "next/image";
import { buttonVariants, Container, Text } from "@/components/ui";

export function InspectionHero() {
  return (
    <section className="relative flex min-h-[min(76dvh,680px)] items-center overflow-hidden bg-surface-dark py-24 text-text-inverse sm:py-32 lg:py-40">
      {/* Official Figma Africa dot-map asset */}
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
        <span className="animate-hero-in text-caption font-normal tracking-[1.12px] text-brand-primary uppercase">
          Book an Inspection
        </span>

        <h1
          style={{ animationDelay: "90ms" }}
          className="animate-hero-in mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.02em] text-text-inverse"
        >
          See the Property
          <br />
          for Yourself.
        </h1>

        <Text
          style={{ animationDelay: "180ms" }}
          variant="lead"
          className="animate-hero-in mt-6 max-w-162.5 text-text-onDarkMuted sm:mt-7"
        >
          A property visit gives you the opportunity to experience the location, explore the
          development and get your questions answered by the Dexta Africa team.
        </Text>

        <div
          style={{ animationDelay: "260ms" }}
          className="animate-hero-in mt-9 w-full sm:mt-11 sm:w-auto"
        >
          <a
            href="#inspection-form"
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "w-full sm:w-auto",
            })}
          >
            Request an Inspection
          </a>
        </div>
      </Container>
    </section>
  );
}
