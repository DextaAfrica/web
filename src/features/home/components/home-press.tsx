import Image from "next/image";
import { Container } from "@/components/ui";
import { PRESS_OUTLETS } from "../data";

export function HomePress() {
  return (
    <section className="bg-background pt-20 md:pt-28 lg:pt-30">
      <Container>
        <div className="flex flex-col items-center gap-8 sm:gap-9">
          <span className="text-caption font-medium tracking-[1.12px] text-text-secondary uppercase">
            As featured in
          </span>

          <div className="grid w-full grid-cols-2 items-center justify-items-center gap-8 px-4 sm:grid-cols-3 lg:grid-cols-6 lg:px-14">
            {PRESS_OUTLETS.map((outlet) =>
              outlet.isRaster ? (
                <Image
                  key={outlet.name}
                  src={outlet.logo}
                  alt={outlet.name}
                  width={outlet.width}
                  height={outlet.height}
                  className="h-auto max-h-7 w-auto object-contain opacity-85"
                />
              ) : (
                <img
                  key={outlet.name}
                  src={outlet.logo}
                  alt={outlet.name}
                  width={outlet.width}
                  height={outlet.height}
                  className="h-auto max-h-7 w-auto object-contain opacity-85"
                />
              ),
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
