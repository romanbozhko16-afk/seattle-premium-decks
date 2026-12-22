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
      {/* Clean Underline Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by type"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line"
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
              className={`-mb-px inline-flex items-baseline gap-1.5 border-b-2 pb-3 pt-1 text-sm font-semibold transition-colors ${
                isSelected
                  ? "border-cedar-600 text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              <span>{option}</span>
              <span className="font-mono text-[11px] opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Visual-First Gallery Grid */}
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article key={project.id} className="group flex flex-col">
            <ProjectPhotoSlot
              src={project.imageSrc}
              filename={project.imageFilename}
              alt={project.imageAlt}
              hasImage={project.hasImage}
              label={project.neighborhood}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="mt-4">
              <h2 className="font-heading text-xl font-semibold text-ink">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-cedar-700">
                {project.neighborhood} &middot; {project.material} &middot;{" "}
                {project.size}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {project.scope}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
