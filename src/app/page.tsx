import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { HERO_IMAGE } from "@/data/projects";
import {
  getProjectImageSrc,
  getProjectsWithAvailability,
  hasProjectImage,
} from "@/lib/media";
import { buildFaqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { EstimateForm } from "@/components/EstimateForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ReviewsTicker } from "@/components/ReviewsTicker";
import {
  ArrowRightIcon,
  MessageIcon,
  PhoneIcon,
  StarIcon,
} from "@/components/Icons";

const SERVICES = [
  {
    href: "/services/custom-decks",
    title: "Custom Cedar Decks",
    note: "Western Red Cedar with waterproofed framing.",
  },
  {
    href: "/services/composite-decking",
    title: "Composite Decking",
    note: "Trex, TimberTech / AZEK, Fiberon & Deckorators.",
  },
  {
    href: "/services/deck-replacement",
    title: "Replacement & Resurfacing",
    note: "Full rebuilds or new boards over solid framing.",
  },
  {
    href: "/services/deck-repair-railings",
    title: "Stairs, Railings & Lighting",
    note: "Aluminum, stainless cable & 12V step lights.",
  },
];

export default function HomePage() {
  const heroExists = hasProjectImage(HERO_IMAGE.filename);
  const heroSrc = getProjectImageSrc(HERO_IMAGE.filename);
  const featuredProjects = getProjectsWithAvailability()
    .filter((project) => project.featured)
    .slice(0, 6);

  return (
    <>
      <JsonLd data={buildFaqSchema(siteConfig.faqs)} />

      {/* 1. FULL-BLEED PHOTO HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {heroExists && (
          <Image
            src={heroSrc}
            alt={HERO_IMAGE.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/68 to-black/35 sm:from-black/80 sm:via-black/48 sm:to-black/15"
        />

        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-6xl items-center px-4 py-16 sm:px-6 lg:min-h-[560px] lg:px-8">
          <div className="max-w-xl space-y-5">
            <p className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-white/95">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                <StarIcon className="h-3.5 w-3.5" />
                <span>5.0 Google &amp; Thumbtack</span>
              </span>
              <span aria-hidden="true" className="text-white/40">&middot;</span>
              <span>WA Lic #{siteConfig.license.number}</span>
              <span aria-hidden="true" className="text-white/40">&middot;</span>
              <span>Seattle, WA</span>
            </p>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-[3.4rem]">
              Custom Decks Built for Seattle.
            </h1>

            <p className="max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
              Western Red Cedar, Trex &amp; TimberTech decks, replacements, and
              railings built for Pacific Northwest rain.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={siteConfig.phoneHref}
                data-cta="call-hero"
                className="cta-heartbeat inline-flex h-12 items-center gap-2 rounded-md bg-cedar-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cedar-700"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                data-cta="sms-hero"
                className="cta-heartbeat cta-heartbeat-light inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-surface-muted"
              >
                <MessageIcon className="h-4 w-4 text-cedar-600" />
                <span>Text Us a Photo</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLIM REVIEWS MARQUEE */}
      <ReviewsTicker />

      {/* 3. CORE SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group rounded-lg border border-line bg-white p-5 transition-colors hover:border-cedar-600/50 hover:bg-surface-muted/60"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-base font-bold text-ink group-hover:text-cedar-600">
                  {service.title}
                </h2>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-cedar-600" />
              </div>
              <p className="mt-1.5 text-sm leading-snug text-ink-secondary">
                {service.note}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. RECENT SEATTLE DECKS */}
      <section className="bg-surface-muted py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 pb-7">
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              Recent Seattle Decks
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-cedar-600"
            >
              <span>All projects</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.id} className="group">
                <ProjectPhotoSlot
                  src={project.imageSrc}
                  filename={project.imageFilename}
                  alt={project.imageAlt}
                  hasImage={project.hasImage}
                  label={project.neighborhood}
                />
                <h3 className="mt-3 font-heading text-base font-bold text-ink">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {project.neighborhood} &middot; {project.material} &middot;{" "}
                  {project.size}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FREE ESTIMATE */}
      <section id="free-estimate" className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  Get a Free Estimate
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Call or text yard photos directly to {siteConfig.ownerName}, or
                  request a free on-site walkthrough with written pricing.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  data-cta="call-estimate-block"
                  className="cta-heartbeat flex items-center justify-between rounded-md bg-slate-950 px-5 py-3.5 text-white transition-colors hover:bg-slate-800"
                >
                  <span className="font-heading text-lg font-bold">
                    {siteConfig.phoneDisplay}
                  </span>
                  <PhoneIcon className="h-4 w-4 text-cedar-400" />
                </a>
                <a
                  href={siteConfig.smsHref}
                  data-cta="sms-estimate-block"
                  className="cta-heartbeat flex items-center justify-between rounded-md bg-cedar-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  <span>Text Yard Photos</span>
                  <MessageIcon className="h-4 w-4" />
                </a>
              </div>

              <p className="text-xs text-ink-muted">
                Serving Seattle, WA &middot; WA #{siteConfig.license.number} &middot;{" "}
                {siteConfig.license.status}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg border border-line bg-surface-muted/50 p-6 sm:p-8">
                <EstimateForm idPrefix="home-estimate" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SINGLE-ROW EXPANDABLE FAQ (40px collapsed; 100% raw HTML + FAQPage JSON-LD) */}
      <section id="faq" className="border-t border-line bg-surface-muted/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={siteConfig.faqs} singleLineDrawer />
        </div>
      </section>
    </>
  );
}
