"use client";

import { useState } from "react";
import type { ProjectCategory } from "@/data/projects";
import type { ResolvedProject } from "@/lib/media";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { CheckCircleIcon } from "@/components/Icons";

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
      {/* Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter projects by type"
        className="flex flex-wrap items-center gap-2.5"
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
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-bold transition-colors ${
                isSelected
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-line-strong bg-surface text-ink-secondary hover:border-slate-900 hover:text-ink"
              }`}
            >
              <span>{option}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-xs ${
                  isSelected
                    ? "bg-white/15 text-white"
                    : "bg-surface-muted text-ink-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xs"
          >
            <ProjectPhotoSlot
              src={project.imageSrc}
              filename={project.imageFilename}
              alt={project.imageAlt}
              hasImage={project.hasImage}
              label={`${project.neighborhood}, Seattle`}
              subtitle={`${project.category} · ${project.size}`}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded bg-cedar-50 px-2.5 py-0.5 text-cedar-700">
                  {project.category}
                </span>
                <span className="rounded bg-surface-muted px-2.5 py-0.5 text-ink-secondary">
                  {project.neighborhood}, Seattle
                </span>
                <span className="text-ink-muted">{project.size}</span>
              </div>

              <h2 className="mt-3 font-heading text-xl font-bold text-ink">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-semibold text-cedar-700">
                {project.material}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {project.scope}
              </p>

              <ul className="mt-4 space-y-2 border-t border-line pt-4">
                {project.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine-700" />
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
