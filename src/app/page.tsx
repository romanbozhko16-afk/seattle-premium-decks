import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { HERO_IMAGE } from "@/data/projects";
import {
  getProjectImageSrc,
  getProjectsWithAvailability,
  hasProjectImage,
} from "@/lib/media";
import { buildFaqSchema, buildHomePageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectLightboxGrid } from "@/components/ProjectLightboxGrid";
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
    note: "Western Red Cedar built for wet winters.",
  },
  {
    href: "/services/composite-decking",
    title: "Composite Decking",
    note: "Trex, TimberTech / AZEK, Fiberon & Deckorators.",
  },
  {
    href: "/services/deck-replacement",
    title: "Replacement & Resurfacing",
    note: "Full rebuilds or new boards on solid framing.",
  },
  {
    href: "/services/deck-repair-railings",
    title: "Stairs, Railings & Lighting",
    note: "Aluminum, cable, wood railings & step lights.",
  },
];

export default function HomePage() {
  const heroExists = hasProjectImage(HERO_IMAGE.filename);
  const heroSrc = getProjectImageSrc(HERO_IMAGE.filename);
  const heroMobileSrc = getProjectImageSrc("hero-seattle-deck-mobile.webp");
  const featuredProjects = getProjectsWithAvailability()
    .filter((project) => project.featured)
    .slice(0, 6);

  return (
    <>
      <JsonLd data={buildHomePageSchema()} />
      <JsonLd data={buildFaqSchema(siteConfig.faqs)} />
      {heroExists && (
        <link
          rel="preload"
          as="image"
          imageSrcSet={`${heroMobileSrc} 768w, ${heroSrc} 1344w`}
          imageSizes="100vw"
          fetchPriority="high"
        />
      )}

      {/* 1. FULL-BLEED PHOTO HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {heroExists && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={heroSrc}
            srcSet={`${heroMobileSrc} 768w, ${heroSrc} 1344w`}
            sizes="100vw"
            alt={HERO_IMAGE.alt}
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-[62%_center] sm:object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/60 to-black/28 sm:from-black/78 sm:via-black/44 sm:to-black/10"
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
              Seattle Deck Builder
            </h1>

            <p className="max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
              Custom cedar and composite decks, replacements, stairs, and
              railings built for Seattle rain.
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
                className="inline-flex h-12 items-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-surface-muted"
              >
                <MessageIcon className="h-4 w-4 text-cedar-600" />
                <span>Text Us a Photo</span>
              </a>
            </div>

            <p className="text-xs font-medium text-white/80">
              Free on-site estimates &middot; Written itemized quote &middot; Permits handled
            </p>
          </div>
        </div>
      </section>

      {/* 2. REVIEWS MARQUEE */}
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
      <section className="cv-auto bg-surface-muted py-14 lg:py-18">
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

          <ProjectLightboxGrid projects={featuredProjects} variant="compact" />
        </div>
      </section>

      {/* 5. FREE ESTIMATE (Ultra-clean, low-friction booking) */}
      <section id="free-estimate" className="cv-auto bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  Free Estimate
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Call, text yard photos, or request a free on-site quote.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  data-cta="call-estimate-block"
                  className="flex items-center justify-between rounded-md bg-slate-950 px-5 py-3.5 text-white transition-colors hover:bg-slate-800"
                >
                  <span className="font-heading text-lg font-bold">
                    {siteConfig.phoneDisplay}
                  </span>
                  <PhoneIcon className="h-4 w-4 text-cedar-400" />
                </a>
                <a
                  href={siteConfig.smsHref}
                  data-cta="sms-estimate-block"
                  className="flex items-center justify-between rounded-md border border-line-strong bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
                >
                  <span>Text Yard Photos</span>
                  <MessageIcon className="h-4 w-4 text-cedar-600" />
                </a>
              </div>

              <p className="text-xs leading-relaxed text-ink-muted">
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink"
                >
                  {siteConfig.address.full}
                </a>
                <br />
                {siteConfig.serviceAreaLabel} &middot; WA #{siteConfig.license.number}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg border border-line bg-surface-muted/50 p-5 sm:p-6">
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
