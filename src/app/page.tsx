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
  CheckCircleIcon,
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/Icons";

const COST_FACTORS = [
  {
    title: "Square Footage & Deck Layout",
    detail:
      "Simple rectangular footprints frame faster than angled edges, multi-level platforms, or bump-outs around bay windows.",
  },
  {
    title: "Elevation & Footings",
    detail:
      "Ground-level decks sit on straightforward footings, while second-story or sloped-lot decks require deeper piers, taller posts, and heavier beams.",
  },
  {
    title: "Old Deck Demolition & Haul-Away",
    detail:
      "Full tear-outs include removing rotted framing, checking and repairing house siding or rim joists, and hauling all lumber away.",
  },
  {
    title: "Composite / PVC vs. Western Red Cedar",
    detail:
      "Western Red Cedar lowers initial material cost, while capped composite (Trex, Fiberon) and PVC (TimberTech / AZEK) cost more up front with minimal long-term upkeep.",
  },
  {
    title: "Stairs, Railings & Lighting",
    detail:
      "Long stair runs, stainless cable or powder-coated aluminum railings, and low-voltage LED step lights add material and layout time.",
  },
  {
    title: "Seattle SDCI Permits & Engineering",
    detail:
      "Decks over 18 inches above grade or in steep-slope Environmentally Critical Areas require Seattle SDCI plans, permits, and inspections.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Call or Text Photos",
    detail:
      "Call (206) 350-2525 or text a few photos of your yard or current deck with rough dimensions and your Seattle neighborhood. You will hear directly from Konstantin.",
  },
  {
    step: "02",
    title: "On-Site Walkthrough & Written Quote",
    detail:
      "We measure your space, inspect existing framing and ledger flashing if you have an old deck, bring composite and cedar samples, and send a written, itemized scope.",
  },
  {
    step: "03",
    title: "Clean, On-Schedule Build",
    detail:
      "We protect your yard, frame with joist tape and proper waterproofing, keep the site clean daily, and walk the finished deck with you before final sign-off.",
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

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#D4DCE2]">
                <span className="inline-flex items-center gap-1.5 text-amber-400">
                  <StarIcon className="h-4 w-4" />
                  <span className="text-white">
                    5.0 Rated on Google ({siteConfig.ratings.google.count}) &amp;
                    Thumbtack ({siteConfig.ratings.thumbtack.count})
                  </span>
                </span>
                <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                  |
                </span>
                <span>WA License #{siteConfig.license.number}</span>
              </div>

              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
                Seattle Deck Builder: Custom Decks, Composite &amp; Replacement
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#D0D7DD] sm:text-lg">
                Local Seattle contractor building Western Red Cedar decks, Trex and
                TimberTech composite decks, full tear-outs, resurfacing, stairs, and
                railings. Waterproofed ledger flashing, butyl joist tape, and solid
                framing built for Seattle rain.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-cedar-600 px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-cedar-700"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.smsHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                  <MessageIcon className="h-4 w-4 text-cedar-400" />
                  <span>Text a Photo for Estimate</span>
                </a>
                <a
                  href="#free-estimate"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 px-5 text-sm font-bold text-[#E5E8EB] transition-colors hover:border-white/40 hover:text-white"
                >
                  Request Free Quote
                </a>
              </div>

              <p className="text-xs text-[#A5B1BA]">
                Based in Seattle, WA. Serving Ballard, West Seattle, Queen Anne,
                Capitol Hill, Wallingford, Magnolia, Ravenna, and all Seattle
                neighborhoods.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 shadow-2xl">
                <ProjectPhotoSlot
                  src={heroSrc}
                  filename={HERO_IMAGE.filename}
                  alt={HERO_IMAGE.alt}
                  hasImage={heroExists}
                  label="Seattle, WA Featured Build"
                  subtitle={`Recommended: ${HERO_IMAGE.recommendedSize}`}
                  aspectClassName="aspect-[16/11]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                  variant="hero"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section aria-label="Credentials and ratings" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <ShieldCheckIcon className="h-5 w-5 shrink-0 text-pine-700" />
              <div className="text-sm leading-tight">
                <p className="font-bold text-ink">
                  WA License{" "}
                  <span className="font-mono">#{siteConfig.license.number}</span>
                </p>
                <p className="text-xs text-ink-muted">Active L&amp;I registration</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircleIcon className="h-5 w-5 shrink-0 text-pine-700" />
              <div className="text-sm leading-tight">
                <p className="font-bold text-ink">Licensed, Bonded &amp; Insured</p>
                <p className="text-xs text-ink-muted">Full residential coverage in WA</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <StarIcon className="h-5 w-5 shrink-0 text-amber-500" />
              <div className="text-sm leading-tight">
                <p className="font-bold text-ink">5.0 Google &amp; Thumbtack</p>
                <p className="text-xs text-ink-muted">
                  {siteConfig.ratings.google.count} Google &middot;{" "}
                  {siteConfig.ratings.thumbtack.count} Thumbtack reviews
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPinIcon className="h-5 w-5 shrink-0 text-cedar-600" />
              <div className="text-sm leading-tight">
                <p className="font-bold text-ink">Locally Owned in Seattle</p>
                <p className="text-xs text-ink-muted">
                  Direct communication with {siteConfig.ownerName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
              Deck Building Services in Seattle
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Four Core Ways We Build &amp; Restore Seattle Decks
            </h2>
            <p className="mt-2.5 text-base text-ink-secondary">
              Every build starts with dry, solid framing, clean ledger waterproofing,
              and straight board lines made to hold up in Pacific Northwest weather.
            </p>
          </div>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-bold text-cedar-600 hover:text-cedar-700"
          >
            <PhoneIcon className="h-4 w-4" />
            <span>Questions? Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {siteConfig.services.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-2xs transition-colors hover:border-line-strong"
            >
              <div>
                <h3 className="font-heading text-xl font-bold text-ink">
                  <Link href={service.href} className="hover:text-cedar-600">
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm font-medium text-cedar-700">
                  {service.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-ink transition-colors hover:text-cedar-600"
                >
                  <span>View {service.shortTitle} Details</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href="#free-estimate"
                  className="text-xs font-semibold text-ink-muted hover:text-cedar-600"
                >
                  Get a Quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. COMPLETED PROJECTS PREVIEW */}
      <section className="border-y border-line bg-surface-muted py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
                Local Portfolio
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Recent Seattle Deck Projects
              </h2>
              <p className="mt-2 text-base text-ink-secondary">
                Composite builds, Western Red Cedar decks, resurfacing upgrades, and
                custom railings across Seattle neighborhoods.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-bold text-ink transition-colors hover:border-slate-900"
            >
              <span>View All Projects</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xs"
              >
                <ProjectPhotoSlot
                  src={project.imageSrc}
                  filename={project.imageFilename}
                  alt={project.imageAlt}
                  hasImage={project.hasImage}
                  label={`${project.neighborhood}, Seattle`}
                  subtitle={`${project.category} · ${project.size}`}
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded bg-cedar-50 px-2 py-0.5 text-cedar-700">
                      {project.category}
                    </span>
                    <span className="text-ink-muted">{project.size}</span>
                  </div>
                  <h3 className="mt-2.5 font-heading text-lg font-bold leading-snug text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-ink-muted">
                    {project.material}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {project.scope}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface px-6 py-4">
            <p className="text-sm font-medium text-ink-secondary">
              Want a ballpark estimate for a similar build at your Seattle home?
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.smsHref}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-cedar-600 hover:text-cedar-700"
              >
                <MessageIcon className="h-4 w-4" />
                <span>Text Us Yard Photos</span>
              </a>
              <span aria-hidden="true" className="text-line-strong">
                |
              </span>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-cedar-600"
              >
                <PhoneIcon className="h-4 w-4 text-cedar-600" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MATERIALS & BRANDS SECTION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
            Decking Brands &amp; Systems
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            Materials Proven in Wet Seattle Yards
          </h2>
          <p className="mt-2.5 text-base text-ink-secondary">
            We install the leading composite, capped PVC, natural cedar, and railing
            systems so you can pick the right balance of traction, color, and
            maintenance for your lot.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.materials.map((brand) => (
            <div
              key={brand.name}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 shadow-2xs"
            >
              <div>
                <span className="inline-block rounded bg-surface-muted px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-ink-muted">
                  {brand.category}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-ink">
                  {brand.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {brand.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-line pt-3 text-xs font-medium text-ink-muted">
                <strong className="text-ink">Best for:</strong> {brand.bestFor}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 text-sm text-ink-secondary">
          Not sure whether Trex, TimberTech / AZEK, or Western Red Cedar fits your
          shaded yard?{" "}
          <a
            href={siteConfig.phoneHref}
            className="font-bold text-cedar-600 underline decoration-cedar-600/35 underline-offset-4 hover:text-cedar-700"
          >
            Call {siteConfig.phoneDisplay}
          </a>{" "}
          and we will bring real board samples to your walkthrough.
        </div>
      </section>

      {/* 6. TRANSPARENT PRICING & WHAT AFFECTS COST */}
      <section className="border-y border-line bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-cedar-400">
                Straightforward Seattle Pricing
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                What Drives Deck Cost in Seattle
              </h2>
              <p className="text-base leading-relaxed text-[#D0D7DD]">
                Online per-square-foot calculators rarely reflect Seattle yards. A
                ground-level cedar platform on flat soil is a completely different
                build than an elevated Queen Anne or West Seattle deck needing
                demolition, deep concrete footings, and SDCI permits.
              </p>
              <div className="rounded-xl border border-cedar-400/35 bg-white/5 p-5">
                <p className="font-heading text-base font-bold text-white">
                  Free on-site estimates with written, itemized scope.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C2CBD2]">
                  We break out framing, decking brand, railings, stairs, and
                  demolition clearly in writing so you can compare cedar vs.
                  composite options side by side with zero surprise add-ons.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="#free-estimate"
                    className="inline-flex h-10 items-center rounded-lg bg-cedar-600 px-4 text-sm font-bold text-white transition-colors hover:bg-cedar-700"
                  >
                    Schedule Free Walkthrough
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/20 px-4 text-sm font-bold text-white hover:bg-white/10"
                  >
                    <PhoneIcon className="h-4 w-4 text-cedar-400" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {COST_FACTORS.map((factor) => (
                <div
                  key={factor.title}
                  className="rounded-xl border border-white/10 bg-slate-900 p-5"
                >
                  <h3 className="font-heading text-base font-bold text-white">
                    {factor.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2CBD2]">
                    {factor.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
            Simple Process
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            How Your Seattle Deck Project Works
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-line bg-surface p-6 shadow-2xs"
            >
              <span className="font-mono text-sm font-bold text-cedar-600">
                STEP {item.step}
              </span>
              <h3 className="mt-2 font-heading text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={siteConfig.smsHref}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
          >
            <MessageIcon className="h-4 w-4 text-cedar-400" />
            <span>Start Step 1: Text Photos to {siteConfig.phoneDisplay}</span>
          </a>
          <a
            href="#free-estimate"
            className="text-sm font-bold text-cedar-600 hover:text-cedar-700"
          >
            Or fill out the estimate form below
          </a>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS */}
      <section className="border-y border-line bg-surface-muted py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
                Verified Seattle Reviews
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                5.0 Rated on Google &amp; Thumbtack
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                5.0 stars across {siteConfig.ratings.google.count} Google reviews and{" "}
                {siteConfig.ratings.thumbtack.count} Thumbtack reviews from local
                homeowners.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.ratings.google.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 text-xs font-bold text-ink hover:border-slate-900"
              >
                <StarIcon className="h-3.5 w-3.5 text-amber-500" />
                <span>Google Reviews (5.0)</span>
              </a>
              <a
                href={siteConfig.ratings.thumbtack.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 text-xs font-bold text-ink hover:border-slate-900"
              >
                <StarIcon className="h-3.5 w-3.5 text-amber-500" />
                <span>Thumbtack Reviews (5.0)</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.reviews.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 shadow-2xs"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <StarIcon key={idx} className="h-4 w-4" />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm font-medium leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-line pt-3">
                  <p className="text-sm font-bold text-ink">{review.author}</p>
                  <p className="text-xs text-ink-muted">
                    {review.platform} &middot; {review.projectContext}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SEATTLE NEIGHBORHOODS SERVED */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
              Strictly Focused on Seattle, WA
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Seattle Neighborhoods We Serve
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              We work strictly across Seattle neighborhoods rather than spreading
              crews thin across distant counties. That keeps estimates fast, job
              sites tight, and our knowledge of Seattle SDCI deck permits, setbacks,
              and hillside drainage rules sharp.
            </p>
            <div className="rounded-xl border border-pine-700/20 bg-pine-50 p-4 text-sm text-ink-secondary">
              <p className="font-bold text-ink">Seattle SDCI Permit Familiarity</p>
              <p className="mt-1 text-xs leading-relaxed">
                We help you understand when an uncovered deck under 18 inches is
                exempt and when a permit, site plan, or ECA steep-slope review is
                required before digging footings.
              </p>
            </div>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 pt-1 text-sm font-bold text-cedar-600 hover:text-cedar-700"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Check scheduling in your neighborhood: {siteConfig.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {siteConfig.neighborhoods.map((area) => (
              <div
                key={area.name}
                className="rounded-lg border border-line bg-surface p-4"
              >
                <div className="flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4 shrink-0 text-cedar-600" />
                  <h3 className="font-heading text-sm font-bold text-ink">
                    {area.name}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {area.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION (Matches FAQPage JSON-LD word-for-word) */}
      <section id="faq" className="border-t border-line bg-surface-muted py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
              Homeowner Answers
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Seattle Deck Building FAQs
            </h2>
          </div>

          <div className="mt-8 divide-y divide-line rounded-xl border border-line bg-surface shadow-2xs">
            {siteConfig.faqs.map((faq) => (
              <div key={faq.question} className="p-6">
                <h3 className="font-heading text-base font-bold text-ink sm:text-lg">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. INLINE ESTIMATE FORM & DIRECT CONTACT */}
      <section
        id="free-estimate"
        className="border-t border-line bg-canvas py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
                  Free On-Site Estimate
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                  Ready to Talk About Your Seattle Deck?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                  Send your project details here, or skip the form and call or text
                  Konstantin directly. Texting 2 or 3 photos of your yard or current
                  deck is the fastest way to get initial ballpark feedback.
                </p>
              </div>

              <div className="space-y-3 rounded-xl border border-line bg-surface p-6 shadow-2xs">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3.5 rounded-lg bg-slate-950 px-4 py-3.5 text-white transition-colors hover:bg-slate-800"
                >
                  <PhoneIcon className="h-5 w-5 shrink-0 text-cedar-400" />
                  <div>
                    <span className="block text-xs text-[#C2CBD2]">
                      Call Konstantin Directly
                    </span>
                    <span className="block font-heading text-lg font-extrabold">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.smsHref}
                  className="flex items-center gap-3.5 rounded-lg border border-cedar-600/30 bg-cedar-50 px-4 py-3.5 text-ink transition-colors hover:bg-[#f6e5da]"
                >
                  <MessageIcon className="h-5 w-5 shrink-0 text-cedar-600" />
                  <div>
                    <span className="block text-xs text-cedar-700">
                      Fastest Option
                    </span>
                    <span className="block font-heading text-base font-bold text-ink">
                      Text Yard Photos to {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <div className="border-t border-line pt-3 text-sm text-ink-secondary">
                  <p>
                    <strong className="text-ink">Email:</strong>{" "}
                    <a
                      href={siteConfig.emailHref}
                      className="underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                  <p className="mt-1">
                    <strong className="text-ink">Service Area:</strong>{" "}
                    {siteConfig.serviceAreaLabel}
                  </p>
                  <p className="mt-1">
                    <strong className="text-ink">WA License:</strong>{" "}
                    <span className="font-mono font-semibold text-ink">
                      {siteConfig.license.number}
                    </span>{" "}
                    ({siteConfig.license.status})
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-8">
                <h3 className="font-heading text-xl font-bold text-ink">
                  Request Your Free Written Quote
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  Written, itemized scope after your free on-site walkthrough in
                  Seattle.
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
