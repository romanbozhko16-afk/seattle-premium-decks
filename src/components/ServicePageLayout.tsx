import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import type { ServicePageDetail } from "@/data/services";
import { getProjectImageSrc, hasProjectImage } from "@/lib/media";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { EstimateForm } from "@/components/EstimateForm";
import { FaqAccordion } from "@/components/FaqAccordion";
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
      <JsonLd data={buildFaqSchema(service.faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/#services" },
          { name: service.h1, href: service.href },
        ])}
      />

      {/* Clean Editorial Header */}
      <section className="border-b border-line bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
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
              <h1 className="font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[2.75rem]">
                {service.h1}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {service.subtitle}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  className="cta-heartbeat inline-flex h-12 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.smsHref}
                  className="cta-heartbeat inline-flex h-12 items-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <MessageIcon className="h-4 w-4 text-cedar-400" />
                  <span>Text a Photo</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProjectPhotoSlot
                src={imageSrc}
                filename={service.imageFilename}
                alt={service.imageAlt}
                hasImage={imageExists}
                label="Seattle, WA"
                aspectClassName="aspect-[4/3]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Compact Quote Sidebar */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                {service.includedTitle}
              </h2>
              <p className="text-base leading-relaxed text-ink-secondary">
                {service.intro}
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2">
              {service.includedItems.map((item, idx) => (
                <div key={item.title} className="space-y-1.5">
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

            <div className="border-t border-line pt-8">
              <h2 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
                {service.seattleSpecificTitle}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.seattleSpecificPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-cedar-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-8">
              <h2 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
                Materials &amp; Hardware
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {service.materialsUsed.join(" · ")}
              </p>
            </div>

            <div>
              <h2 className="mb-4 font-heading text-xl font-semibold text-ink sm:text-2xl">
                Questions
              </h2>
              <FaqAccordion items={service.faqs} />
            </div>
          </div>

          {/* Quote Sidebar */}
          <aside className="lg:col-span-5">
            <div className="space-y-8">
              <div className="border border-line-strong bg-surface p-6">
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  Free Written Quote
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Serving Seattle, WA &middot; WA #{siteConfig.license.number}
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
                    minimal
                  />
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Other Services
                </h3>
                <ul className="mt-3 divide-y divide-line">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={other.href}
                        className="flex items-center justify-between py-2.5 text-sm font-medium text-ink hover:text-cedar-600"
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
