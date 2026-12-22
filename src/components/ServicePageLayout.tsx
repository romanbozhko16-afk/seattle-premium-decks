import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import type { ServicePageDetail } from "@/data/services";
import { getProjectImageSrc, hasProjectImage } from "@/lib/media";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { EstimateForm } from "@/components/EstimateForm";
import {
  ArrowRightIcon,
  MessageIcon,
  PhoneIcon,
} from "@/components/Icons";

interface ServicePageLayoutProps {
  service: ServicePageDetail;
}

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const imageExists = hasProjectImage(service.imageFilename);
  const imageSrc = getProjectImageSrc(service.imageFilename);
  const otherServices = siteConfig.services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/#services" },
          { name: service.h1, href: service.href },
        ])}
      />

      {/* Editorial Warm Stone Header */}
      <section className="border-b border-line-strong/80 bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink">{service.h1}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-cedar-700">
                {siteConfig.serviceAreaLabel} / WA Lic #{siteConfig.license.number}
              </p>
              <h1 className="font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[2.75rem]">
                {service.h1}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
                {service.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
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
                  <span>Text a Photo for Estimate</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProjectPhotoSlot
                src={imageSrc}
                filename={service.imageFilename}
                alt={service.imageAlt}
                hasImage={imageExists}
                label={siteConfig.serviceAreaLabel}
                subtitle="Recommended: 1400 x 1000 px landscape photo"
                aspectClassName="aspect-[14/10]"
                variant="hero"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Quote Sidebar */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                {service.includedTitle}
              </h2>
              <p className="text-base leading-relaxed text-ink-secondary">
                {service.intro}
              </p>
            </div>

            {/* Ruled 2x2 Architectural Spec Grid (No floating SaaS cards) */}
            <div className="grid gap-x-8 gap-y-7 border-t border-line-strong pt-7 sm:grid-cols-2">
              {service.includedItems.map((item, idx) => (
                <div key={item.title} className="space-y-2">
                  <span className="font-mono text-[11px] text-cedar-600">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Seattle-Specific Standards (Left Accent Rule Block) */}
            <div className="border-y border-line-strong bg-surface-muted/60 px-6 py-7 sm:px-8">
              <h2 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
                {service.seattleSpecificTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {service.seattleSpecificPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-cedar-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials & Hardware Ruled List (Zero pill-tag clouds) */}
            <div>
              <h2 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
                Materials &amp; Hardware Specified
              </h2>
              <ul className="mt-4 divide-y divide-line border-y border-line-strong">
                {service.materialsUsed.map((material, idx) => (
                  <li
                    key={material}
                    className="flex items-baseline gap-4 py-3 text-sm text-ink"
                  >
                    <span className="font-mono text-[11px] text-ink-muted">
                      0{idx + 1}
                    </span>
                    <span className="font-medium">{material}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service FAQs */}
            <div>
              <h2 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
                Common Questions About This Service
              </h2>
              <div className="mt-4 divide-y divide-line border-y border-line-strong">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <h3 className="font-heading text-base font-semibold text-ink">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quote Sidebar */}
          <aside className="lg:col-span-5">
            <div className="space-y-8">
              <div className="border border-line-strong bg-surface p-6">
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  Get a Free Written Quote
                </h2>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  Serving Seattle, WA only. {siteConfig.ownerName} inspects your site
                  and provides a written, itemized scope.
                </p>
                <div className="mt-5">
                  <EstimateForm
                    defaultProjectType={
                      service.slug === "composite-decking"
                        ? "Composite / PVC Deck (Trex, TimberTech)"
                        : service.slug === "deck-replacement"
                        ? "Full Deck Replacement / Tear-Out"
                        : service.slug === "deck-repair-railings"
                        ? "Deck Stairs, Railings & Lighting"
                        : "Custom Wood / Cedar Deck"
                    }
                    idPrefix={`svc-${service.slug}`}
                    compact
                  />
                </div>
              </div>

              <div className="border-t border-line-strong pt-5">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                  Other Seattle Deck Services
                </h3>
                <ul className="mt-3 divide-y divide-line border-b border-line">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={other.href}
                        className="flex items-center justify-between py-3 text-sm font-medium text-ink transition-colors hover:text-cedar-600"
                      >
                        <span>{other.title}</span>
                        <ArrowRightIcon className="h-4 w-4 text-ink-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
