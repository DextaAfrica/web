"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatedCounter,
  buttonVariants,
  Container,
  Eyebrow,
  Heading,
  Text,
} from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { ROUTES } from "@/lib/routes";
import { HERO_METRICS } from "../data";

export function HomeHero() {
  const [storyOpen, setStoryOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (storyOpen && !dialog.open) {
      dialog.showModal();
    } else if (!storyOpen && dialog.open) {
      dialog.close();
    }
  }, [storyOpen]);

  return (
    <section className="relative flex items-center overflow-hidden bg-surface-dark py-14 text-text-inverse sm:py-20 lg:min-h-170 lg:py-24">
      {/* Official Figma Africa dot-map asset */}
      <Image
        src="/images/inspection/africa-dot-map.png"
        alt=""
        aria-hidden="true"
        width={506}
        height={463}
        priority
        className="pointer-events-none absolute top-8 left-12 h-70 w-auto object-contain opacity-[0.07] select-none sm:h-95 lg:left-35 lg:h-115.75"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-6">
            <div>
              <Eyebrow className="animate-hero-in inline-block">Dexta Africa Real Estate</Eyebrow>

              <h1
                style={{ animationDelay: "80ms" }}
                className="animate-hero-in mt-4 font-display text-[clamp(2.5rem,4.8vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.02em] text-text-inverse"
              >
                Live. Invest.
                <br />
                Build a Legacy.
              </h1>

              <Text
                style={{ animationDelay: "140ms" }}
                variant="lead"
                className="animate-hero-in mt-5 max-w-lg text-text-onDarkMuted"
              >
                Thoughtfully engineered residential, hospitality, and mixed-use communities across
                Lagos and Ogun State.
              </Text>

              <div
                style={{ animationDelay: "200ms" }}
                className="animate-hero-in mt-8 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-6"
              >
                <Link
                  href={ROUTES.PROPERTIES}
                  onClick={() =>
                    trackEvent("cta_click", { location: "home_hero", label: "View Our Projects" })
                  }
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  View Our Projects
                </Link>
                <Link
                  href={ROUTES.BOOK_INSPECTION}
                  onClick={() =>
                    trackEvent("cta_click", { location: "home_hero", label: "Or Contact Sales" })
                  }
                  className="text-body-md font-medium text-text-inverse transition-opacity hover:opacity-75"
                >
                  Or Contact Sales
                </Link>
              </div>
            </div>

            <div
              style={{ animationDelay: "260ms" }}
              className="animate-hero-in mt-12 grid grid-cols-3 divide-x divide-white/10 sm:max-w-132.75 lg:mt-16"
            >
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className={`flex flex-col gap-2 px-4 py-6 sm:px-7 sm:py-8 ${metric.surfaceClass}`}
                >
                  <AnimatedCounter
                    value={metric.value}
                    className="font-display text-[clamp(1.625rem,3vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.01em] text-text-inverse"
                  />
                  <span className="text-caption leading-5.5 text-text-onDarkMuted sm:text-body-sm">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ animationDelay: "180ms" }} className="animate-hero-in lg:col-span-6">
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              aria-label="Watch the Dexta story"
              className="group relative block h-88 w-full cursor-pointer overflow-hidden bg-surface-cardDark text-left sm:h-120 lg:h-160"
            >
              <Image
                src="/images/home/hero-video-poster.png"
                alt="Dexta Africa story video preview"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 622px"
                className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[#0b0b0b]/60"
              />

              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white pl-1 shadow-lg ring-8 ring-white/15 transition-all duration-300 group-hover:scale-105 group-hover:ring-white/30 sm:size-20"
              >
                <img
                  src="/images/home/icon-play.svg"
                  alt=""
                  width={26}
                  height={28}
                  className="size-6 sm:h-7 sm:w-6.5"
                />
              </span>

              <span className="absolute bottom-6 left-6 flex items-center gap-2.5 sm:bottom-8 sm:left-8">
                <span aria-hidden="true" className="size-1.5 bg-brand-primary" />
                <span className="text-body-sm font-medium text-text-inverse">
                  Watch the Dexta story
                </span>
              </span>
            </button>
          </div>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        aria-label="The Dexta Africa Story"
        onClose={() => setStoryOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setStoryOpen(false);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl border border-border-dark bg-surface-cardDark p-6 text-text-inverse shadow-lg backdrop:bg-black/80 backdrop:backdrop-blur-xs sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-caption font-medium tracking-[1.12px] text-brand-primary uppercase">
              Our Story
            </span>
            <Heading as="h2" size="md" className="mt-1 text-text-inverse">
              Building Lasting Communities Across Nigeria
            </Heading>
          </div>
          <button
            type="button"
            aria-label="Close story modal"
            onClick={() => setStoryOpen(false)}
            className="inline-flex size-9 shrink-0 items-center justify-center text-text-onDarkMuted hover:bg-white/10 hover:text-text-inverse"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              className="size-5"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="relative mt-5 aspect-video w-full overflow-hidden bg-surface-dark">
          <Image
            src="/images/home/hero-video-poster.png"
            alt="Dexta Africa story"
            fill
            className="object-cover opacity-85"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-6 text-center">
            <Text variant="lead" className="max-w-md text-text-inverse">
              Dexta Africa delivers residential, hospitality, site &amp; service, and mixed-use
              developments built for long-term value.
            </Text>
            <Link
              href={ROUTES.BOOK_INSPECTION}
              onClick={() => setStoryOpen(false)}
              className={buttonVariants({ variant: "primary", size: "sm", className: "mt-6" })}
            >
              Schedule a Site Inspection
            </Link>
          </div>
        </div>
      </dialog>
    </section>
  );
}
