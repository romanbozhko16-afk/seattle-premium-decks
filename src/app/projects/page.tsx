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

      <section className="border-b border-line-strong/80 bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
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
            Seattle Deck Projects &amp; Recent Builds
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Filter by composite decks, Western Red Cedar builds, or stair and
            railing upgrades across Seattle neighborhoods.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <ProjectsGallery projects={projects} />

        {/* Bottom Architectural CTA Band */}
        <div className="mt-16 border-t border-line-strong pt-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                Planning a Similar Deck in Seattle?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Text a couple of photos of your yard or current deck and let us know
                which build above matches what you have in mind. We provide free
                on-site estimates with written, itemized scopes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <MessageIcon className="h-4 w-4 text-cedar-600" />
                <span>Text Us a Photo</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
