import fs from "node:fs";
import path from "node:path";
import { projectsData, type ProjectItem } from "@/data/projects";

export interface ResolvedProject extends ProjectItem {
  imageSrc: string;
  hasImage: boolean;
}

const PROJECTS_PUBLIC_SUBDIR = "/images/projects";

function resolveBestFilename(filename: string): string | null {
  const dir = path.join(process.cwd(), "public", "images", "projects");
  const originalPath = path.join(dir, filename);
  const webpName = filename.replace(/\.(jpe?g|png)$/i, ".webp");
  const webpPath = path.join(dir, webpName);

  const hasOriginal = fs.existsSync(originalPath);
  const hasWebp = webpName !== filename && fs.existsSync(webpPath);

  if (hasWebp && hasOriginal) {
    // If client later drops in a newer JPG, automatically serve it; otherwise serve faster WebP
    const origMtime = fs.statSync(originalPath).mtimeMs;
    const webpMtime = fs.statSync(webpPath).mtimeMs;
    return origMtime > webpMtime + 2000 ? filename : webpName;
  }
  if (hasWebp) return webpName;
  if (hasOriginal) return filename;
  return null;
}

export function hasProjectImage(filename: string): boolean {
  return resolveBestFilename(filename) !== null;
}

export function getProjectImageSrc(filename: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const resolved = resolveBestFilename(filename) || filename;
  return `${basePath}${PROJECTS_PUBLIC_SUBDIR}/${resolved}`;
}

export function getProjectsWithAvailability(): ResolvedProject[] {
  return projectsData.map((project) => ({
    ...project,
    imageSrc: getProjectImageSrc(project.imageFilename),
    hasImage: hasProjectImage(project.imageFilename),
  }));
}
