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
import {
  ArrowRightIcon,
  MessageIcon,
  PhoneIcon,
  StarIcon,
} from "@/components/Icons";

const BRIEF_MATERIALS = [
  {
    name: "Trex",
    note: "Capped composite in Enhance, Select, and Transcend lines.",
  },
  {
    name: "TimberTech / AZEK",
    note: "Zero-wood-core PVC and composite built for shaded Seattle lots.",
  },
  {
    name: "Fiberon",
    note: "Moisture-capped composite with natural cedar and driftwood tones.",
  },
  {
    name: "Deckorators",
    note: "Mineral-based Surestone boards with strong wet-weather grip.",
  },
  {
    name: "Western Red Cedar",
    note: "Tight-knot or clear cedar paired with butyl joist tape.",
  },
  {
    name: "Railings & Lighting",
    note: "Black aluminum, 316 stainless cable, cedar railings, and 12V lights.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Call or Text Photos",
    detail: "Send 2 or 3 yard photos and rough dimensions to (206) 350-2525.",
  },
  {
    step: "02",
    title: "Walkthrough & Written Quote",
    detail: "Konstantin checks framing on site and writes an itemized scope.",
  },
  {
    step: "03",
    title: "Clean, On-Schedule Build",
    detail: "Proper flashing, joist tape, solid framing, and daily site cleanup.",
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

      {/* 1. CLEAN MODERN HERO */}
      <section className="border-b border-line bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-6">
              <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                <span className="inline-flex items-center gap-1 font-medium text-ink">
                  <StarIcon className="h-3.5 w-3.5 text-cedar-600" />
                  <span>5.0 Google &amp; Thumbtack</span>
                </span>
                <span aria-hidden="true">/</span>
                <span>WA #{siteConfig.license.number}</span>
              </p>

              <h1 className="font-heading text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.025em] text-ink sm:text-[3.35rem]">
                Seattle Deck Builder: Custom, Composite &amp; Replacement
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-ink-secondary sm:text-lg">
                Western Red Cedar, Trex, and TimberTech decks framed with proper
                flashing and joist tape for Seattle rain.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.smsHref}
                  className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <MessageIcon className="h-4 w-4 text-cedar-400" />
                  <span>Text a Photo</span>
                </a>
                <a
                  href="#free-estimate"
                  className="px-1 text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
                >
                  Free Quote
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProjectPhotoSlot
                src={heroSrc}
                filename={HERO_IMAGE.filename}
                alt={HERO_IMAGE.alt}
                hasImage={heroExists}
                label="Seattle, WA"
                aspectClassName="aspect-[16/11]"
                sizes="(max-width: 1024px) 100vw, 48vw"
                priority
                variant="hero"
              />
            </div>
          </div>

          {/* Quiet single-row credentials strip */}
          <div className="mt-12 grid gap-4 border-t border-line pt-6 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <p className="font-mono text-ink">
              WA Lic #{siteConfig.license.number}
            </p>
            <p className="text-ink-secondary">Licensed, Bonded &amp; Insured in WA</p>
            <p className="text-ink-secondary">
              5.0 Google ({siteConfig.ratings.google.count}) &middot; 5.0 Thumbtack (
              {siteConfig.ratings.thumbtack.count})
            </p>
            <p className="text-ink-secondary">Locally Owned &middot; Serving Seattle, WA</p>
          </div>
        </div>
      </section>

      {/* 2. SERVICES (4 clean, concise rows) */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
            Services
          </h2>
          <a
            href={siteConfig.phoneHref}
            className="text-sm font-semibold text-cedar-700 hover:text-ink"
          >
            Call {siteConfig.phoneDisplay} for a free walkthrough
          </a>
        </div>

        <div className="divide-y divide-line border-y border-line-strong">
          {siteConfig.services.map((service, index) => (
            <Link
              key={service.slug}
              href={service.href}
              className="group grid items-center gap-3 py-6 transition-colors hover:bg-surface/70 md:grid-cols-12 md:px-2"
            >
              <div className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-mono text-xs text-cedar-600">
                  0{index + 1}
                </span>
                <h3 className="font-heading text-xl font-semibold text-ink group-hover:text-cedar-600">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-ink-secondary md:col-span-6">
                {service.tagline}
              </p>
              <div className="flex md:col-span-1 md:justify-end">
                <ArrowRightIcon className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-cedar-600" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. PROJECTS GALLERY (Visual-first, 2-line captions) */}
      <section className="border-y border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 pb-8">
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
              Recent Seattle Builds
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
            >
              <span>All projects</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.id} className="group">
                <ProjectPhotoSlot
                  src={project.imageSrc}
                  filename={project.imageFilename}
                  alt={project.imageAlt}
                  hasImage={project.hasImage}
                  label={project.neighborhood}
                />
                <h3 className="mt-3.5 font-heading text-lg font-semibold leading-snug text-ink">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {project.neighborhood} &middot; {project.material} &middot;{" "}
                  {project.size}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MATERIALS & BRANDS (Crisp, scannable, full SEO/GEO keywords) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
              Materials We Build With
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              We bring physical composite and cedar samples to your estimate so you
              can check color and traction in Seattle daylight.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {BRIEF_MATERIALS.map((item) => (
              <div key={item.name} className="border-t border-line pt-4">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS & PRICING (One concise dark anchor band) */}
      <section className="bg-slate-950 py-16 text-[#EAE6DE] lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
              Simple Process, Written Pricing
            </h2>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cedar-400 hover:text-white"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map((item) => (
              <div key={item.step}>
                <span className="font-mono text-xs text-cedar-400">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BCC5C0]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-8 lg:flex-row lg:items-center">
            <p className="max-w-2xl text-sm leading-relaxed text-[#C7CFCA]">
              <strong className="font-semibold text-white">
                Free on-site estimates with written, itemized scope.
              </strong>{" "}
              Final pricing reflects deck size, height off grade, demolition, cedar
              vs. composite or PVC, stairs, railings, and Seattle SDCI permits.
            </p>
            <a
              href="#free-estimate"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[2px] bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
            >
              Schedule Walkthrough
            </a>
          </div>
        </div>
      </section>

      {/* 6. REVIEWS + SEATTLE NEIGHBORHOODS (Light & airy) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
            5.0 Rated in Seattle
          </h2>
          <div className="flex gap-5 font-mono text-xs">
            <a
              href={siteConfig.ratings.google.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
            >
              Google ({siteConfig.ratings.google.count})
            </a>
            <a
              href={siteConfig.ratings.thumbtack.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
            >
              Thumbtack ({siteConfig.ratings.thumbtack.count})
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.reviews.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between border-t border-line-strong pt-5"
            >
              <blockquote className="font-heading text-lg leading-snug text-ink">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4">
                <p className="text-sm font-semibold text-ink">{review.author}</p>
                <p className="font-mono text-[11px] text-ink-muted">
                  {review.platform} &middot; 5.0
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Compact Seattle Neighborhoods + SDCI Strip */}
        <div className="mt-16 grid gap-6 border-t border-line-strong pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-heading text-2xl font-semibold text-ink">
              Serving Seattle, WA
            </h2>
            <p className="mt-1.5 text-xs text-ink-muted">
              Familiar with Seattle SDCI permits (&gt;18&quot; height &amp; ECA
              slopes).
            </p>
          </div>
          <div className="lg:col-span-8">
            <SeattleServiceStrip />
          </div>
        </div>
      </section>

      {/* 7. FAQ (Native HTML <details>: 100% raw HTML for Google/AI, zero visual clutter) */}
      <section id="faq" className="border-t border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
                Common Questions
              </h2>
              <p className="mt-3 text-sm text-ink-secondary">
                Direct answers on Seattle permits, materials, timelines, and quotes.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={siteConfig.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREE ESTIMATE FORM */}
      <section
        id="free-estimate"
        className="border-t border-line bg-canvas py-16 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
                Get a Free Estimate
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Text yard photos for the fastest reply, or send project details here
                to schedule a free walkthrough with {siteConfig.ownerName}.
              </p>

              <div className="space-y-2.5">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-[2px] bg-slate-950 px-5 py-3.5 text-white transition-colors hover:bg-slate-800"
                >
                  <span className="font-heading text-lg font-semibold">
                    {siteConfig.phoneDisplay}
                  </span>
                  <PhoneIcon className="h-4 w-4 text-cedar-400" />
                </a>
                <a
                  href={siteConfig.smsHref}
                  className="flex items-center justify-between rounded-[2px] border border-line-strong bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <span>Text Yard Photos</span>
                  <MessageIcon className="h-4 w-4 text-cedar-600" />
                </a>
              </div>

              <p className="font-mono text-xs text-ink-muted">
                {siteConfig.email} &middot; WA #{siteConfig.license.number}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line-strong bg-surface p-6 sm:p-8">
                <EstimateForm idPrefix="home-estimate" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
