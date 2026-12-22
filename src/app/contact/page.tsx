import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildContactPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EstimateForm } from "@/components/EstimateForm";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Free Deck Estimate in Seattle, WA | Contact",
  description:
    "Request a free on-site deck estimate in Seattle, WA. Call or text (206) 350-2525, attach backyard photos, and receive a written, itemized scope from WA Lic #SEATTPD749L2.",
  path: "/contact",
  ogTitle: "Contact Seattle Premium Decks | Free Seattle Deck Estimate",
  ogDescription:
    "Call or text (206) 350-2525 or send project details online for a free on-site deck estimate anywhere in Seattle, WA.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildContactPageSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Free Estimate", href: "/contact" },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 text-xs font-medium text-ink-muted"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">Free Estimate</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-[2.75rem]">
                Free Estimate
              </h1>
              <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                Text yard photos for the fastest reply, or send your details to
                schedule a free walkthrough with {siteConfig.ownerName}.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={siteConfig.phoneHref}
                data-cta="call-contact-page"
                className="flex items-center justify-between rounded-md bg-slate-950 px-5 py-4 text-white transition-colors hover:bg-slate-800"
              >
                <span className="font-heading text-xl font-bold">
                  {siteConfig.phoneDisplay}
                </span>
                <PhoneIcon className="h-4 w-4 text-cedar-400" />
              </a>

              <a
                href={siteConfig.smsHref}
                data-cta="sms-contact-page"
                className="flex items-center justify-between rounded-md border border-line-strong bg-white px-5 py-4 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
              >
                <span>Text Us a Photo: {siteConfig.phoneDisplay}</span>
                <MessageIcon className="h-4 w-4 text-cedar-600" />
              </a>
            </div>

            <dl className="divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-xs font-semibold text-ink-muted">Office</dt>
                <dd className="text-right">
                  <a
                    href={siteConfig.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
                  >
                    {siteConfig.address.full}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-xs font-semibold text-ink-muted">Email</dt>
                <dd>
                  <a
                    href={siteConfig.emailHref}
                    className="text-ink underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-xs font-semibold text-ink-muted">Area</dt>
                <dd className="text-ink">{siteConfig.serviceAreaLabel}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-xs font-semibold text-ink-muted">Hours</dt>
                <dd className="text-ink">{siteConfig.hours.display}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="text-xs font-semibold text-ink-muted">License</dt>
                <dd className="font-medium text-ink">
                  {siteConfig.license.number} ({siteConfig.license.status})
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-line bg-surface-muted/50 p-6 sm:p-8">
              <EstimateForm idPrefix="contact-estimate" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
