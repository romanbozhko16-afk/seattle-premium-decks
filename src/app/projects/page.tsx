import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { getProjectsWithAvailability } from "@/lib/media";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Seattle Deck Projects Gallery | Composite, Cedar & Railings",
  description:
    "Browse completed Seattle deck projects by Seattle Premium Decks: composite decks, Western Red Cedar builds, resurfacing, stairs, and aluminum or cable railings.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Seattle Deck Projects Gallery | Seattle Premium Decks",
    description:
      "Composite builds, Western Red Cedar decks, resurfacing, and railing upgrades across Ballard, West Seattle, Wallingford, Queen Anne, and Ravenna.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  const projects = getProjectsWithAvailability();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Projects", href: "/projects" },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">Projects</li>
          </ol>
        </nav>

        <h1 className="font-heading text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-[2.75rem]">
          Seattle Deck Projects
        </h1>
        <p className="mt-2 max-w-xl text-base text-ink-secondary">
          Composite builds, Western Red Cedar decks, and stair or railing upgrades
          across Seattle.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <ProjectsGallery projects={projects} />

        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-ink">
              Free Estimate
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Free on-site estimates anywhere in Seattle, WA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <a
              href={siteConfig.phoneHref}
              className="cta-heartbeat inline-flex h-11 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              className="cta-heartbeat cta-heartbeat-light inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              <span>Free Estimate</span>
            </Link>
            <a
              href={siteConfig.smsHref}
              className="cta-heartbeat cta-heartbeat-light inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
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
