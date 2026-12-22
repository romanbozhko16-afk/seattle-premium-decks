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
  CheckCircleIcon,
  MessageIcon,
  PhoneIcon,
  ShieldCheckIcon,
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

      {/* Top Service Hero */}
      <section className="border-b border-line bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#B6C0C8]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-white">{service.h1}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cedar-400">
                <ShieldCheckIcon className="h-4 w-4" />
                <span>
                  {siteConfig.serviceAreaLabel} &middot; WA Lic #{siteConfig.license.number}
                </span>
              </p>
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                {service.h1}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#D0D7DD] sm:text-lg">
                {service.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-cedar-600 px-5 text-sm font-bold text-white transition-colors hover:bg-cedar-700"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.smsHref}
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-bold text-white transition-colors hover:bg-white/15"
                >
                  <MessageIcon className="h-4 w-4 text-cedar-400" />
                  <span>Text a Photo for Estimate</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 shadow-2xl">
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
        </div>
      </section>

      {/* Main Content + Scope */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {service.includedTitle}
              </h2>
              <p className="text-base leading-relaxed text-ink-secondary">
                {service.intro}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {service.includedItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-line bg-surface p-5 shadow-2xs"
                >
                  <h3 className="font-heading text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Seattle-specific craftsmanship */}
            <div className="rounded-xl border border-line bg-surface-muted p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                {service.seattleSpecificTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {service.seattleSpecificPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-pine-700" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials & Brands */}
            <div>
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Materials &amp; Hardware We Use
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {service.materialsUsed.map((material) => (
                  <li
                    key={material}
                    className="rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink"
                  >
                    {material}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service FAQs */}
            <div>
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Common Questions About This Service
              </h2>
              <div className="mt-5 divide-y divide-line rounded-xl border border-line bg-surface">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="p-5">
                    <h3 className="font-heading text-base font-bold text-ink">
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
            <div className="space-y-6">
              <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
                <h2 className="font-heading text-xl font-bold text-ink">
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

              <div className="rounded-xl border border-line bg-surface-muted p-5">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-ink-muted">
                  Other Seattle Deck Services
                </h3>
                <ul className="mt-3 space-y-2">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={other.href}
                        className="flex items-center justify-between rounded-lg bg-surface px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:text-cedar-600"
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
