import Image from "next/image";
import { Container, Reveal, Section } from "@/components/ui";
import { PRESS_OUTLETS } from "../data";

function PressLogo({ outlet }: { outlet: (typeof PRESS_OUTLETS)[number] }) {
  return (
    <div className="flex shrink-0 items-center justify-center px-8 sm:px-12">
      {outlet.isRaster ? (
        <Image
          src={outlet.logo}
          alt={outlet.name}
          width={outlet.width}
          height={outlet.height}
          className="h-auto max-h-7 w-auto object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
        />
      ) : (
        <img
          src={outlet.logo}
          alt={outlet.name}
          width={outlet.width}
          height={outlet.height}
          className="h-auto max-h-7 w-auto object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
        />
      )}
    </div>
  );
}

export function HomePress() {
  return (
    <Section surface="white" spacing="sm" className="border-y border-border-subtle">
      <Container>
        <Reveal>
          <div className="flex flex-col items-center gap-7 sm:gap-9">
            <span className="text-caption font-medium tracking-[1.12px] text-text-secondary uppercase">
              As featured in
            </span>

            {/* TV-style seamless infinite horizontal marquee */}
            <div className="marquee-mask w-full overflow-hidden py-1">
              <div className="animate-marquee flex w-max items-center hover:[animation-play-state:paused]">
                <div className="flex items-center">
                  {PRESS_OUTLETS.map((outlet) => (
                    <PressLogo key={`track-1-${outlet.name}`} outlet={outlet} />
                  ))}
                </div>
                <div className="flex items-center" aria-hidden="true">
                  {PRESS_OUTLETS.map((outlet) => (
                    <PressLogo key={`track-2-${outlet.name}`} outlet={outlet} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
