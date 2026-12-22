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
import { FaqAccordion, SeattleServiceStrip } from "@/components/FaqAccordion";
import { ReviewsTicker } from "@/components/ReviewsTicker";
import {
  ArrowRightIcon,
  MessageIcon,
  PhoneIcon,
  StarIcon,
} from "@/components/Icons";

const SERVICE_CARDS = [
  {
    href: "/services/custom-decks",
    title: "Custom Cedar Decks",
    note: "Western Red Cedar with waterproofed framing.",
    imageFilename: "service-custom-cedar-deck.jpg",
    alt: "Custom Western Red Cedar deck built in Seattle",
  },
  {
    href: "/services/composite-decking",
    title: "Composite Decking",
    note: "Trex, TimberTech / AZEK, Fiberon & Deckorators.",
    imageFilename: "service-composite-deck.jpg",
    alt: "Composite deck installation in Seattle",
  },
  {
    href: "/services/deck-replacement",
    title: "Replacement & Resurfacing",
    note: "Full tear-downs or new boards over solid framing.",
    imageFilename: "service-deck-replacement.jpg",
    alt: "Replaced and resurfaced backyard deck in Seattle",
  },
  {
    href: "/services/deck-repair-railings",
    title: "Stairs, Railings & Lighting",
    note: "Aluminum, stainless cable, wood railings & step lights.",
    imageFilename: "service-railings-stairs.jpg",
    alt: "Deck stairs, black aluminum railings, and step lighting in Seattle",
  },
];

const STEPS = [
  { num: "1", title: "Call or text photos", note: "Send 2 or 3 yard shots to (206) 350-2525." },
  { num: "2", title: "Free on-site quote", note: "Walkthrough with written, itemized pricing." },
  { num: "3", title: "Built clean & on time", note: "Proper flashing, joist tape, and solid framing." },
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

      {/* 1. FULL-BLEED VISUAL HERO */}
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
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/68 to-black/35 sm:from-black/82 sm:via-black/52 sm:to-black/15"
        />

        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-6xl items-center px-4 py-16 sm:px-6 lg:min-h-[580px] lg:px-8">
          <div className="max-w-xl space-y-5">
            <p className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-white/90">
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
              railings built to last in Pacific Northwest rain.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={siteConfig.phoneHref}
                className="cta-heartbeat inline-flex h-12 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cedar-700"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                className="cta-heartbeat inline-flex h-12 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-surface-muted"
              >
                <MessageIcon className="h-4 w-4 text-cedar-600" />
                <span>Text Us a Photo</span>
              </a>
              <a
                href="#free-estimate"
                className="cta-heartbeat inline-flex h-12 items-center rounded-md border border-white/40 bg-black/30 px-4 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-black/45"
              >
                Free Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLIM REVIEWS MARQUEE (44px tall) */}
      <ReviewsTicker />

      {/* 3. WHAT WE BUILD (4 Visual Photo Cards) */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex items-end justify-between gap-4 pb-8">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            What We Build
          </h2>
          <a
            href={siteConfig.phoneHref}
            className="text-sm font-semibold text-cedar-600 hover:text-cedar-700"
          >
            {siteConfig.phoneDisplay}
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {SERVICE_CARDS.map((card) => {
            const exists = hasProjectImage(card.imageFilename);
            const src = getProjectImageSrc(card.imageFilename);
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group block"
              >
                <ProjectPhotoSlot
                  src={src}
                  filename={card.imageFilename}
                  alt={card.alt}
                  hasImage={exists}
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-ink group-hover:text-cedar-600">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-secondary">{card.note}</p>
                  </div>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-cedar-600" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. RECENT SEATTLE DECKS (Clean Photo Gallery) */}
      <section className="bg-surface-muted py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 pb-8">
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              Recent Seattle Decks
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-cedar-600"
            >
              <span>See all</span>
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

      {/* 5. HOW IT WORKS + BRANDS (Ultra-clean, low-text strip) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
          How It Works
        </h2>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.num} className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted font-heading text-sm font-bold text-cedar-600">
                {step.num}
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{step.note}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 border-t border-line pt-6 text-xs leading-relaxed text-ink-muted">
          <strong className="font-semibold text-ink">Materials:</strong> Trex &middot;
          TimberTech / AZEK &middot; Fiberon &middot; Deckorators &middot; Western Red
          Cedar &middot; Aluminum &amp; Cable Railings. Free on-site estimates with
          written, itemized scope. Licensed, Bonded &amp; Insured (WA #
          {siteConfig.license.number}).
        </p>
      </section>

      {/* 6. FREE ESTIMATE SECTION */}
      <section
        id="free-estimate"
        className="border-t border-line bg-surface-muted py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                  Get a Free Estimate
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Call or text yard photos directly to {siteConfig.ownerName}, or
                  send your project details here.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="cta-heartbeat flex items-center justify-between rounded-md bg-slate-950 px-5 py-3.5 text-white transition-colors hover:bg-slate-800"
                >
                  <span className="font-heading text-lg font-bold">
                    {siteConfig.phoneDisplay}
                  </span>
                  <PhoneIcon className="h-4 w-4 text-cedar-400" />
                </a>
                <a
                  href={siteConfig.smsHref}
                  className="cta-heartbeat flex items-center justify-between rounded-md bg-cedar-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  <span>Text Yard Photos</span>
                  <MessageIcon className="h-4 w-4" />
                </a>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold text-ink">
                  Serving Seattle, WA (SDCI Permits &amp; Inspections)
                </p>
                <SeattleServiceStrip />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg bg-white p-6 shadow-xs sm:p-8">
                <EstimateForm idPrefix="home-estimate" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SINGLE-ROW EXPANDABLE FAQ (44px collapsed; 100% raw HTML + FAQPage JSON-LD) */}
      <section id="faq" className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={siteConfig.faqs} singleLineDrawer />
        </div>
      </section>
    </>
  );
}
