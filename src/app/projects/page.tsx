import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { buildPageMetadata } from "@/lib/metadata";
import { getProjectsWithAvailability } from "@/lib/media";
import {
  buildBreadcrumbSchema,
  buildProjectsCollectionSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Seattle Deck Projects Gallery | Composite, Cedar & Railings",
  description:
    "Browse completed Seattle deck projects by Seattle Premium Decks: composite decks, Western Red Cedar builds, resurfacing, stairs, and aluminum or cable railings.",
  path: "/projects",
  ogTitle: "Seattle Deck Projects Gallery | Seattle Premium Decks",
  ogDescription:
    "Composite builds, Western Red Cedar decks, resurfacing, and railing upgrades across Ballard, West Seattle, Wallingford, Queen Anne, and Ravenna.",
  imageFilename: "project-1-composite-ballard.jpg",
  imageAlt: "Elevated composite deck with black aluminum railings in Ballard, Seattle",
});

export default function ProjectsPage() {
  const projects = getProjectsWithAvailability();

  return (
    <>
      <JsonLd data={buildProjectsCollectionSchema(projects)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Projects", href: "/projects" },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 text-xs font-medium text-ink-muted"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">Projects</li>
          </ol>
        </nav>

        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-[2.75rem]">
          Seattle Deck Projects
        </h1>
        <p className="mt-2 max-w-xl text-base text-ink-secondary">
          Composite builds, Western Red Cedar decks, and stair or railing upgrades
          across Seattle. Click any photo to inspect details.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <ProjectsGallery projects={projects} />

        <div className="mt-16 flex flex-col justify-between gap-6 rounded-lg border border-line bg-surface-muted/60 p-6 md:flex-row md:items-center sm:p-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-ink">
              Free Estimate
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Free on-site estimates anywhere in Seattle, WA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              data-cta="call-projects-cta"
              className="cta-heartbeat inline-flex h-11 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              data-cta="estimate-projects-cta"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
            >
              <span>Free Estimate</span>
            </Link>
            <a
              href={siteConfig.smsHref}
              data-cta="sms-projects-cta"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
            >
              <MessageIcon className="h-4 w-4 text-cedar-600" />
              <span>Text Us a Photo</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
