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
import {
  ArrowRightIcon,
  MessageIcon,
  PhoneIcon,
  StarIcon,
} from "@/components/Icons";

const COST_FACTORS = [
  {
    code: "01",
    title: "Square Footage & Footprint",
    detail:
      "Simple rectangular decks frame quickly. Angled edges, multi-level steps, and bump-outs around bay windows add framing layout and waste.",
  },
  {
    code: "02",
    title: "Elevation & Concrete Footings",
    detail:
      "Ground-level platforms sit on straightforward piers. Second-story and sloped Seattle lots need deeper footings, taller posts, and heavier beams.",
  },
  {
    code: "03",
    title: "Demolition & Haul-Away",
    detail:
      "Full tear-outs include stripping rotted framing, inspecting house rim joists and siding behind the ledger, and hauling all old lumber away.",
  },
  {
    code: "04",
    title: "Cedar vs. Composite or PVC",
    detail:
      "Western Red Cedar keeps initial material cost lower. Capped composite (Trex, Fiberon) and PVC (TimberTech / AZEK) cost more up front with minimal upkeep.",
  },
  {
    code: "05",
    title: "Stairs, Railings & Lighting",
    detail:
      "Long stair runs, powder-coated aluminum or stainless cable railings, and 12V stair riser lighting add hardware and precision install time.",
  },
  {
    code: "06",
    title: "Seattle SDCI Permits & Slopes",
    detail:
      "Decks higher than 18 inches above grade or located in steep-slope Environmentally Critical Areas require Seattle SDCI permits and inspections.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Call or Text Photos",
    detail:
      "Call (206) 350-2525 or text 2 or 3 photos of your yard or current deck with rough dimensions and your Seattle neighborhood. You hear directly from Konstantin.",
  },
  {
    step: "02",
    title: "On-Site Walkthrough & Written Quote",
    detail:
      "We measure your space, probe existing framing and ledger flashing if you have an old deck, bring composite and cedar samples, and send a written, itemized scope.",
  },
  {
    step: "03",
    title: "Clean, On-Schedule Build",
    detail:
      "We protect your yard, frame with butyl joist tape and metal Z-flashing, keep the site swept daily, and walk the finished deck with you before final sign-off.",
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

      {/* 1. EDITORIAL ARCHITECTURAL HERO (Warm Stone Paper Ground) */}
      <section className="border-b border-line-strong/80 bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <StarIcon className="h-3.5 w-3.5 text-cedar-600" />
                  <span>
                    5.0 Google ({siteConfig.ratings.google.count}) &amp; Thumbtack (
                    {siteConfig.ratings.thumbtack.count})
                  </span>
                </span>
                <span aria-hidden="true" className="hidden text-line-strong sm:inline">
                  /
                </span>
                <span>WA Lic #{siteConfig.license.number}</span>
              </div>

              <h1 className="font-heading text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[3.1rem]">
                Seattle Deck Builder: Custom Decks, Composite &amp; Replacement
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
                Local Seattle contractor building Western Red Cedar decks, Trex and
                TimberTech composite decks, full replacements, stairs, and railings.
                Built with waterproofed ledger flashing, butyl joist tape, and solid
                framing made for Seattle rain.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    <span>Call {siteConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={siteConfig.smsHref}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    <MessageIcon className="h-4 w-4 text-cedar-400" />
                    <span>Text a Photo for Estimate</span>
                  </a>
                </div>
                <p>
                  <a
                    href="#free-estimate"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-cedar-600 hover:decoration-cedar-600"
                  >
                    <span>Or request a free written quote online</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                </p>
              </div>

              <p className="border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
                Based in Seattle, WA. Serving Ballard, West Seattle, Queen Anne,
                Capitol Hill, Wallingford, Magnolia, Ravenna, and nearby Seattle
                neighborhoods.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ProjectPhotoSlot
                src={heroSrc}
                filename={HERO_IMAGE.filename}
                alt={HERO_IMAGE.alt}
                hasImage={heroExists}
                label="Seattle, WA / Featured Build"
                subtitle={`Recommended: ${HERO_IMAGE.recommendedSize}`}
                aspectClassName="aspect-[16/11]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority
                variant="hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL TRUST LEDGER BAR */}
      <section aria-label="Credentials and ratings" className="border-b border-line-strong/80 bg-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="py-4 sm:pr-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                WA Contractor License
              </p>
              <p className="mt-1 font-mono text-sm font-medium text-ink">
                #{siteConfig.license.number}
              </p>
            </div>
            <div className="py-4 sm:px-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                Coverage
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Licensed, Bonded &amp; Insured
              </p>
            </div>
            <div className="py-4 sm:pr-5 lg:px-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                Verified Ratings
              </p>
              <p className="mt-1 whitespace-nowrap text-sm font-semibold text-ink">
                5.0 Google ({siteConfig.ratings.google.count}) / Thumbtack (
                {siteConfig.ratings.thumbtack.count})
              </p>
            </div>
            <div className="py-4 sm:pl-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                Ownership
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Locally Owned in Seattle
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES (Ruled 4-Row Architectural Index) */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.25rem]">
              Deck Building &amp; Restoration Services
            </h2>
          </div>
          <div className="flex flex-col justify-between gap-3 lg:col-span-5 lg:items-end">
            <p className="text-sm leading-relaxed text-ink-secondary lg:text-right">
              Every project starts with dry framing, metal ledger flashing, and
              board spacing built for wet Seattle winters.
            </p>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cedar-700 hover:text-ink"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>Discuss your scope: {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="divide-y divide-line border-y border-line-strong">
          {siteConfig.services.map((service, index) => (
            <article
              key={service.slug}
              className="group grid gap-5 py-7 transition-colors hover:bg-surface/70 lg:grid-cols-12 lg:items-start lg:px-3"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-cedar-600">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-ink">
                    <Link
                      href={service.href}
                      className="transition-colors group-hover:text-cedar-600"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {service.tagline}
                  </p>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {service.description}
                </p>
                <ul className="space-y-1.5 text-xs text-ink-secondary">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 bg-cedar-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-cedar-600"
                >
                  <span>Explore {service.shortTitle}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href="#free-estimate"
                  className="font-mono text-xs text-ink-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
                >
                  Request quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. COMPLETED PROJECTS PREVIEW (Frameless Editorial Gallery) */}
      <section className="border-y border-line bg-surface-muted/70 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line-strong pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.25rem]">
                Recent Seattle Deck Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                Composite builds, Western Red Cedar decks, resurfacing upgrades, and
                custom railings across Seattle neighborhoods.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600 hover:decoration-cedar-600"
            >
              <span>View full project gallery</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-x-7 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <ProjectPhotoSlot
                  src={project.imageSrc}
                  filename={project.imageFilename}
                  alt={project.imageAlt}
                  hasImage={project.hasImage}
                  label={`${project.neighborhood}, Seattle`}
                  subtitle={`${project.category} / ${project.size}`}
                />
                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    <span>{project.neighborhood}</span>
                    <span>
                      {project.category} / {project.size}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cedar-700">
                    {project.material}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.scope}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-line-strong pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-ink-secondary">
              Planning a similar build in Seattle? Send a quick photo of your yard
              for ballpark feedback.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
              <a
                href={siteConfig.smsHref}
                className="inline-flex items-center gap-1.5 text-cedar-700 hover:text-ink"
              >
                <MessageIcon className="h-4 w-4" />
                <span>Text Yard Photos</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1.5 text-ink hover:text-cedar-600"
              >
                <PhoneIcon className="h-4 w-4 text-cedar-600" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MATERIALS & BRANDS (Two-Column Architectural Specification Ledger) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.15rem]">
              Materials &amp; Decking Brands
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Seattle shade, evergreens, and 9 months of rain punish cheap boards
              fast. We install proven composite, PVC, Western Red Cedar, and railing
              systems and bring physical samples to every walkthrough.
            </p>
            <p className="pt-2 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-cedar-700 underline decoration-cedar-600/40 underline-offset-4 hover:text-ink"
              >
                Call {siteConfig.phoneDisplay} for material samples
              </a>
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line-strong lg:col-span-8">
            {siteConfig.materials.map((brand) => (
              <div
                key={brand.name}
                className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {brand.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    {brand.category}
                  </p>
                </div>
                <div className="space-y-1.5 sm:col-span-8">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {brand.summary}
                  </p>
                  <p className="text-xs text-ink-muted">
                    <strong className="font-semibold text-ink">Best fit:</strong>{" "}
                    {brand.bestFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENT SEATTLE PRICING (Single Dark Timber Anchor Band) */}
      <section className="border-y border-slate-800 bg-slate-950 py-16 text-[#EAE6DE] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-cedar-400">
                Transparent Seattle Pricing
              </p>
              <h2 className="font-heading text-3xl font-semibold text-white sm:text-[2.25rem]">
                What Affects Deck Cost in Seattle
              </h2>
              <p className="text-sm leading-relaxed text-[#C7CFCA] sm:text-[15px]">
                Generic per-square-foot estimates miss what actually drives labor on
                a Seattle lot. A flat ground-level cedar platform is a different
                build than an elevated West Seattle or Queen Anne deck requiring old
                lumber haul-away, deeper concrete piers, and SDCI inspections.
              </p>
              <div className="border-l-2 border-cedar-400 pl-4">
                <p className="font-heading text-lg font-semibold text-white">
                  Free on-site estimates with written, itemized scope.
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BCC5C0]">
                  We separate framing, decking brand, stairs, railings, and
                  demolition clearly in writing so you can weigh cedar vs. composite
                  without guesswork.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#free-estimate"
                  className="inline-flex h-11 items-center rounded-[2px] bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  Schedule Free Walkthrough
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-white/50"
                >
                  <PhoneIcon className="h-4 w-4 text-cedar-400" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-7">
              {COST_FACTORS.map((factor) => (
                <div key={factor.title} className="bg-slate-950 p-6">
                  <span className="font-mono text-[11px] text-cedar-400">
                    {factor.code}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-white">
                    {factor.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#BCC5C0]">
                    {factor.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (Ruled 3-Column Swiss Strip) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.25rem]">
            How a Build Runs From Quote to Walkthrough
          </h2>
          <a
            href={siteConfig.smsHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-cedar-700 underline decoration-cedar-600/40 underline-offset-4 hover:text-ink"
          >
            <MessageIcon className="h-4 w-4" />
            <span>Start Step 01: Text Photos</span>
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="border-t-2 border-ink pt-5">
              <span className="font-heading text-3xl font-semibold text-cedar-600">
                {item.step}
              </span>
              <h3 className="mt-3 font-heading text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. VERIFIED CUSTOMER REVIEWS (Editorial Pull-Quotes) */}
      <section className="border-y border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-line-strong pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.25rem]">
                What Seattle Homeowners Say
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                5.0 rating on Google ({siteConfig.ratings.google.count} reviews) and
                5.0 on Thumbtack ({siteConfig.ratings.thumbtack.count} reviews).
              </p>
            </div>
            <div className="flex flex-wrap gap-5 font-mono text-xs font-medium">
              <a
                href={siteConfig.ratings.google.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
              >
                Google Profile (5.0)
              </a>
              <a
                href={siteConfig.ratings.thumbtack.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
              >
                Thumbtack Profile (5.0)
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.reviews.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between border-t border-line-strong pt-5"
              >
                <blockquote className="font-heading text-[18px] leading-snug text-ink">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <div
                    className="flex items-center gap-0.5 text-cedar-600"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <StarIcon key={idx} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-ink">
                    {review.author}
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {review.platform} / {review.projectContext}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SEATTLE NEIGHBORHOODS SERVED (Ruled Directory) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.15rem]">
              Strictly Focused on Seattle, WA
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              We work strictly across Seattle neighborhoods instead of stretching
              crews across distant counties. That keeps estimates fast, schedules
              predictable, and our familiarity with Seattle SDCI deck permits,
              property setbacks, and hillside drainage sharp.
            </p>
            <div className="border-l-2 border-pine-700 pl-4 text-sm text-ink-secondary">
              <p className="font-semibold text-ink">Seattle SDCI Permit Guidance</p>
              <p className="mt-1 text-xs leading-relaxed">
                We review height above grade (over 18 inches), lot coverage, and
                steep-slope Environmentally Critical Area (ECA) rules before digging
                footings.
              </p>
            </div>
            <p className="pt-1 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-cedar-700 underline decoration-cedar-600/40 underline-offset-4 hover:text-ink"
              >
                Check availability in your neighborhood:{" "}
                <span className="whitespace-nowrap">{siteConfig.phoneDisplay}</span>
              </a>
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-5 border-t border-line-strong pt-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3 lg:border-t-0 lg:pt-0">
            {siteConfig.neighborhoods.map((area) => (
              <div key={area.name} className="border-t border-line pt-3">
                <h3 className="font-heading text-base font-semibold text-ink">
                  {area.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {area.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION (Matches FAQPage JSON-LD word-for-word) */}
      <section id="faq" className="border-t border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.15rem]">
                Seattle Deck Building FAQs
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Direct answers on Seattle permits, cedar vs. composite in rain,
                resurfacing existing framing, timelines, and licensing.
              </p>
              <p className="pt-2 text-sm">
                <a
                  href={siteConfig.phoneHref}
                  className="font-semibold text-cedar-700 underline decoration-cedar-600/40 underline-offset-4 hover:text-ink"
                >
                  Have a site-specific question? Call {siteConfig.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="divide-y divide-line border-y border-line-strong lg:col-span-8">
              {siteConfig.faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. INLINE ESTIMATE FORM & DIRECT CONTACT */}
      <section
        id="free-estimate"
        className="border-t border-line-strong bg-surface-muted py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-heading text-3xl font-semibold text-ink sm:text-[2.25rem]">
                  Request a Free Seattle Deck Estimate
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  Send your project details here, or skip the form and call or text{" "}
                  {siteConfig.ownerName} directly. Texting 2 or 3 photos of your yard
                  or current deck is the fastest way to get initial ballpark feedback.
                </p>
              </div>

              <div className="space-y-3 border-t border-line-strong pt-5">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-[2px] bg-slate-950 px-5 py-4 text-white transition-colors hover:bg-slate-800"
                >
                  <div>
                    <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#B6C0BC]">
                      Call {siteConfig.ownerName} Directly
                    </span>
                    <span className="mt-0.5 block font-heading text-xl font-semibold">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                  <PhoneIcon className="h-5 w-5 text-cedar-400" />
                </a>

                <a
                  href={siteConfig.smsHref}
                  className="flex items-center justify-between rounded-[2px] border border-line-strong bg-surface px-5 py-4 text-ink transition-colors hover:border-ink"
                >
                  <div>
                    <span className="block font-mono text-[10.5px] uppercase tracking-wider text-cedar-700">
                      Fastest Option
                    </span>
                    <span className="mt-0.5 block font-heading text-lg font-semibold text-ink">
                      Text Yard Photos: {siteConfig.phoneDisplay}
                    </span>
                  </div>
                  <MessageIcon className="h-5 w-5 text-cedar-600" />
                </a>
              </div>

              <dl className="space-y-2 border-t border-line-strong pt-4 text-sm text-ink-secondary">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase text-ink-muted">Email</dt>
                  <dd>
                    <a
                      href={siteConfig.emailHref}
                      className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase text-ink-muted">Area</dt>
                  <dd className="text-ink">{siteConfig.serviceAreaLabel}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase text-ink-muted">WA License</dt>
                  <dd className="font-mono text-ink">
                    {siteConfig.license.number} ({siteConfig.license.status})
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line-strong bg-surface p-6 sm:p-8">
                <h3 className="font-heading text-2xl font-semibold text-ink">
                  Written, Itemized Scope After Walkthrough
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  Serving Seattle, WA only. Attach yard photos if handy.
                </p>
                <div className="mt-6">
                  <EstimateForm idPrefix="home-estimate" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
