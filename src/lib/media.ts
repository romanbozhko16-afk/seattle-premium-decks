import fs from "node:fs";
import path from "node:path";
import { projectsData, type ProjectItem } from "@/data/projects";

export interface ResolvedProject extends ProjectItem {
  imageSrc: string;
  hasImage: boolean;
}

const PROJECTS_PUBLIC_SUBDIR = "/images/projects";

/**
 * Checks at build/server time whether a real client photo has been dropped into
 * `public/images/projects/<filename>`. If present, the site automatically renders
 * the real photo with zero code edits. If not present yet, a clean styled
 * architectural placeholder card renders without console 404 errors.
 */
export function hasProjectImage(filename: string): boolean {
  const absolutePath = path.join(
    process.cwd(),
    "public",
    "images",
    "projects",
    filename
  );
  return fs.existsSync(absolutePath);
}

export function getProjectImageSrc(filename: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${basePath}${PROJECTS_PUBLIC_SUBDIR}/${filename}`;
}

export function getProjectsWithAvailability(): ResolvedProject[] {
  return projectsData.map((project) => ({
    ...project,
    imageSrc: getProjectImageSrc(project.imageFilename),
    hasImage: hasProjectImage(project.imageFilename),
  }));
}
