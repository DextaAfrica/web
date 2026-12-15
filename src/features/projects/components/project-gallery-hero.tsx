"use client";

import { useEffect, useRef, useState } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants, Container, Eyebrow, Heading, Text } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import { buildHref } from "@/lib/url";
import type { ProjectDetail } from "../data";

export function ProjectGalleryHero({ project }: { project: ProjectDetail }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  const openLightbox = (idx: number) => {
    trackEvent("cta_click", {
      location: "project_gallery",
      project: project.name,
      photoIndex: idx,
    });
    setLightboxIndex(idx);
  };

  const totalPhotos = project.gallery.length;
  const activePhoto = lightboxIndex !== null ? project.gallery[lightboxIndex % totalPhotos] : null;

  return (
    <section className="bg-background pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pb-24">
      <Container>
        <div className="animate-hero-in flex flex-col gap-4">
          <Link
            href={ROUTES.PROPERTIES}
            className="inline-flex w-fit items-center gap-2 text-body-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            <img
              src="/images/home/icon-arrow-left.svg"
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="size-4"
            />
            Back to Properties
          </Link>

          <Eyebrow className="mt-2">{project.category}</Eyebrow>

          <Heading as="h1" size="hero" className="mt-1">
            {project.name}
          </Heading>
        </div>

        {/* Asymmetric 3-tile gallery matching Figma 2750:3503 */}
        <div
          style={{ animationDelay: "100ms" }}
          className="animate-hero-in mt-8 grid grid-cols-1 gap-4 lg:mt-10 lg:grid-cols-12"
        >
          <button
            type="button"
            onClick={() => openLightbox(0)}
            className="group relative aspect-4/3 w-full cursor-pointer overflow-hidden bg-surface-subtle text-left lg:col-span-8 lg:aspect-auto lg:h-152"
          >
            <Image
              src={project.gallery[0]!.src}
              alt={project.gallery[0]!.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className={cn(
                "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]",
                project.gallery[0]!.imageClass ?? "object-center",
              )}
            />
          </button>

          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
            <button
              type="button"
              onClick={() => openLightbox(1)}
              className="group relative aspect-4/3 w-full cursor-pointer overflow-hidden bg-surface-subtle lg:aspect-auto lg:h-74"
            >
              <Image
                src={project.gallery[1]!.src}
                alt={project.gallery[1]!.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className={cn(
                  "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                  project.gallery[1]!.imageClass ?? "object-center",
                )}
              />
            </button>

            <button
              type="button"
              onClick={() => openLightbox(2)}
              className="group relative aspect-4/3 w-full cursor-pointer overflow-hidden bg-surface-dark lg:aspect-auto lg:h-74"
            >
              <Image
                src={project.gallery[2]!.src}
                alt={project.gallery[2]!.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className={cn(
                  "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                  project.gallery[2]!.imageClass ?? "object-center",
                )}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/40"
              />
              <div className="relative z-10 flex h-full flex-col items-center justify-center text-text-inverse">
                <span className="font-display text-heading-lg font-medium">+{totalPhotos}</span>
                <span className="text-body-sm text-text-onDarkMuted">View Gallery</span>
              </div>
            </button>
          </div>
        </div>

        {/* Location & Primary Actions */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-border-subtle pb-10 lg:mt-10 lg:flex-row lg:items-end">
          <div className="flex max-w-xl flex-col gap-2">
            <Heading as="h2" size="md" className="font-medium">
              {project.location}
            </Heading>
            <Text variant="lead">{project.tagline}</Text>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={buildHref(ROUTES.BOOK_INSPECTION, { project: project.slug }) as Route}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "project_details_hero",
                  label: "Book an Inspection",
                  project: project.name,
                })
              }
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "w-full sm:w-auto",
              })}
            >
              Book an Inspection
            </Link>
            <Link
              href={ROUTES.PLAN_VISIT}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "project_details_hero",
                  label: "Request Brochure",
                  project: project.name,
                })
              }
              className={buttonVariants({
                variant: "outline",
                size: "md",
                className: "w-full sm:w-auto",
              })}
            >
              Request Brochure
            </Link>
          </div>
        </div>
      </Container>

      {/* Gallery Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIndex(null)}
        aria-label={`${project.name} photo gallery`}
        className="m-auto w-[min(94vw,64rem)] bg-surface-dark p-4 text-text-inverse backdrop:bg-black/85 sm:p-6"
      >
        {activePhoto && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-body-sm font-medium">
                {project.name} — {(lightboxIndex! % totalPhotos) + 1} / {totalPhotos}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery"
                className="flex size-9 cursor-pointer items-center justify-center border border-white/20 text-text-inverse transition-colors hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-16/10 w-full overflow-hidden bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 94vw, 960px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-body-sm text-text-onDarkMuted">{activePhoto.alt}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => ((prev ?? 0) - 1 + totalPhotos) % totalPhotos)
                  }
                  aria-label="Previous photo"
                  className="flex size-10 cursor-pointer items-center justify-center border border-white/20 transition-colors hover:bg-white/10"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((prev) => ((prev ?? 0) + 1) % totalPhotos)}
                  aria-label="Next photo"
                  className="flex size-10 cursor-pointer items-center justify-center border border-white/20 transition-colors hover:bg-white/10"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
