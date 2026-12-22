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
import { ReviewsTicker } from "@/components/ReviewsTicker";
import {
  ArrowRightIcon,
  MessageIcon,
  PhoneIcon,
  StarIcon,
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

      {/* Service Landing Hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 text-xs font-medium text-ink-muted"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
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
            <div className="space-y-4 lg:col-span-7">
              <p className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-ink-secondary">
                <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                  <StarIcon className="h-3.5 w-3.5 text-amber-500" />
                  <span>5.0 Google &amp; Thumbtack</span>
                </span>
                <span aria-hidden="true" className="text-line-strong">&middot;</span>
                <span>WA Lic #{siteConfig.license.number}</span>
                <span aria-hidden="true" className="text-line-strong">&middot;</span>
                <span>Seattle, WA</span>
              </p>

              <h1 className="font-heading text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[2.75rem]">
                {service.h1}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {service.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={siteConfig.phoneHref}
                  data-cta={`call-service-${service.slug}`}
                  className="cta-heartbeat inline-flex h-12 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.smsHref}
                  data-cta={`sms-service-${service.slug}`}
                  className="inline-flex h-12 items-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
                >
                  <MessageIcon className="h-4 w-4 text-cedar-600" />
                  <span>Text Us a Photo</span>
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

      {/* Verified Social Proof for Direct Search & Google Ads Visitors */}
      <ReviewsTicker />

      {/* Main Content + Estimate Sidebar */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {service.includedTitle}
              </h2>
              <p className="text-base leading-relaxed text-ink-secondary">
                {service.intro}
              </p>
            </div>

            <div className="grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
              {service.includedItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-line bg-white p-4"
                >
                  <h3 className="font-heading text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-line pt-8">
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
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
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cedar-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-8">
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Materials &amp; Hardware
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {service.materialsUsed.join(" · ")}
              </p>
            </div>

            <div className="border-t border-line pt-8">
              <h2 className="mb-3 font-heading text-xl font-bold text-ink sm:text-2xl">
                Questions
              </h2>
              <FaqAccordion items={service.faqs} />
            </div>
          </div>

          {/* Free Estimate Sidebar */}
          <aside className="lg:col-span-5">
            <div className="space-y-8">
              <div className="rounded-lg border border-line bg-surface-muted/50 p-5 sm:p-6">
                <h2 className="font-heading text-2xl font-bold text-ink">
                  Free Estimate
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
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

              <div className="rounded-lg border border-line bg-white p-5">
                <h3 className="font-heading text-sm font-bold text-ink">
                  Other Services
                </h3>
                <ul className="mt-2 divide-y divide-line">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={other.href}
                        className="flex items-center justify-between py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:text-cedar-600"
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
