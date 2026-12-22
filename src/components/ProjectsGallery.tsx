"use client";

import { useState } from "react";
import type { ProjectCategory } from "@/data/projects";
import type { ResolvedProject } from "@/lib/media";
import { ProjectLightboxGrid } from "@/components/ProjectLightboxGrid";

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
              <span className="text-xs font-normal opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Visual-First Gallery Grid with Click-to-Zoom Lightbox */}
      <div className="mt-10">
        <ProjectLightboxGrid projects={visibleProjects} variant="detailed" />
      </div>
    </div>
  );
}
