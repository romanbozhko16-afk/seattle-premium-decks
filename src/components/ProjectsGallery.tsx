"use client";

import { useState } from "react";
import type { ProjectCategory } from "@/data/projects";
import type { ResolvedProject } from "@/lib/media";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Composite",
  "Cedar",
  "Stairs & Railings",
];

interface ProjectsGalleryProps {
  projects: ResolvedProject[];
}

export function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div>
      {/* Architectural Underline Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by type"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line-strong"
      >
        {FILTER_OPTIONS.map((option) => {
          const count =
            option === "All"
              ? projects.length
              : projects.filter((p) => p.category === option).length;
          const isSelected = activeFilter === option;

          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(option)}
              className={`-mb-px inline-flex items-baseline gap-2 border-b-2 pb-3 pt-1 text-sm font-semibold transition-colors ${
                isSelected
                  ? "border-cedar-600 text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              <span>{option}</span>
              <span className="font-mono text-[11px] opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Frameless Architectural Project Grid */}
      <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article key={project.id} className="group flex flex-col">
            <ProjectPhotoSlot
              src={project.imageSrc}
              filename={project.imageFilename}
              alt={project.imageAlt}
              hasImage={project.hasImage}
              label={`${project.neighborhood}, Seattle`}
              subtitle={`${project.category} / ${project.size}`}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="mt-4 flex flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                <span>{project.neighborhood}, Seattle</span>
                <span>
                  {project.category} / {project.size}
                </span>
              </div>

              <h2 className="mt-2 font-heading text-xl font-semibold text-ink sm:text-2xl">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-cedar-700">
                {project.material}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {project.scope}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                {project.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-cedar-600"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
