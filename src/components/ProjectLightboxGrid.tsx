"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ResolvedProject } from "@/lib/media";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { CloseIcon } from "@/components/Icons";

interface ProjectLightboxGridProps {
  projects: ResolvedProject[];
  variant?: "compact" | "detailed";
}

export function ProjectLightboxGrid({
  projects,
  variant = "compact",
}: ProjectLightboxGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeProject = activeIndex !== null ? projects[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % projects.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + projects.length) % projects.length
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, projects.length]);

  const gridClass =
    variant === "compact"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      : "grid gap-x-8 gap-y-12 md:grid-cols-2";

  const sizes =
    variant === "compact"
      ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      : "(max-width: 768px) 100vw, 50vw";

  return (
    <>
      <div className={gridClass}>
        {projects.map((project, index) => (
          <article key={project.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Inspect photo of ${project.title} in ${project.neighborhood}`}
              className="relative block w-full cursor-zoom-in text-left focus-visible:rounded-lg"
            >
              <ProjectPhotoSlot
                src={project.imageSrc}
                filename={project.imageFilename}
                alt={project.imageAlt}
                hasImage={project.hasImage}
                label={project.neighborhood}
                sizes={sizes}
              />
            </button>

            {variant === "compact" ? (
              <>
                <h3 className="mt-3 font-heading text-base font-bold text-ink">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {[project.neighborhood, project.material, project.size]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </>
            ) : (
              <div className="mt-4">
                <h2 className="font-heading text-xl font-bold text-ink">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-cedar-700">
                  {[project.neighborhood, project.material, project.size]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.scope}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>

      {activeProject && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-slate-950 text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-black sm:aspect-[16/10]">
              {activeProject.hasImage && (
                <Image
                  src={activeProject.imageSrc}
                  alt={activeProject.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                  priority
                />
              )}
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-cedar-400">
                  {[
                    activeProject.neighborhood.includes("Seattle")
                      ? activeProject.neighborhood
                      : `${activeProject.neighborhood}, Seattle`,
                    activeProject.material,
                    activeProject.size,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/75">
                  {activeProject.scope}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {projects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + projects.length) % projects.length
                        )
                      }
                      aria-label="Previous project photo"
                      className="inline-flex h-9 items-center rounded-md border border-white/20 px-3 text-xs font-semibold text-white transition-colors hover:border-white/50"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % projects.length)
                      }
                      aria-label="Next project photo"
                      className="inline-flex h-9 items-center rounded-md border border-white/20 px-3 text-xs font-semibold text-white transition-colors hover:border-white/50"
                    >
                      Next
                    </button>
                  </>
                )}
                <Link
                  href="/contact"
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex h-9 items-center rounded-md bg-cedar-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  Free Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
