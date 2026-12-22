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

      <section className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#B6C0C8]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-white">Projects</li>
            </ol>
          </nav>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Seattle Deck Projects &amp; Recent Builds
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#D0D7DD]">
            Filter by composite decks, Western Red Cedar builds, or stair and
            railing upgrades across Seattle neighborhoods.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <ProjectsGallery projects={projects} />

        {/* Bottom CTA Strip */}
        <div className="mt-14 rounded-xl border border-line bg-surface p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Planning a Similar Deck in Seattle?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Text a couple of photos of your yard or current deck and let us know
                which style above matches what you have in mind. We provide free
                on-site estimates with written, itemized scopes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-cedar-600 px-5 text-sm font-bold text-white transition-colors hover:bg-cedar-700"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-canvas px-5 text-sm font-bold text-ink transition-colors hover:bg-surface-muted"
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
