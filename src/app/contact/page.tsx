import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EstimateForm } from "@/components/EstimateForm";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Free Deck Estimate in Seattle, WA | Contact",
  description:
    "Request a free on-site deck estimate in Seattle, WA. Call or text (206) 350-2525, attach backyard photos, and receive a written, itemized scope from WA Lic #SEATTPD749L2.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Seattle Premium Decks | Free Seattle Deck Estimate",
    description:
      "Call or text (206) 350-2525 or send project details online for a free on-site deck estimate anywhere in Seattle, WA.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />

      <section className="border-b border-line-strong/80 bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink">Contact</li>
            </ol>
          </nav>

          <h1 className="font-heading text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-[2.75rem]">
            Request a Free Seattle Deck Estimate
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Send your project details with optional yard photos below, or call or
            text {siteConfig.phoneDisplay} to speak directly with{" "}
            {siteConfig.ownerName}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Estimate Form */}
          <div className="lg:col-span-7">
            <div className="border border-line-strong bg-surface p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-semibold text-ink">
                Tell Us About Your Project
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Free on-site walkthroughs and written, itemized quotes for Seattle
                homeowners.
              </p>
              <div className="mt-6">
                <EstimateForm idPrefix="contact-estimate" />
              </div>
            </div>
          </div>

          {/* Direct Contact Info */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <h2 className="font-heading text-xl font-semibold text-ink">
                  Call or Text Directly
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  Want the fastest answer? Text 2 or 3 photos of your yard or current
                  deck along with your Seattle neighborhood.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-[2px] bg-slate-950 px-5 py-4 text-white transition-colors hover:bg-slate-800"
                >
                  <div>
                    <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#B6C0BC]">
                      Call Now
                    </span>
                    <span className="mt-0.5 block font-heading text-xl font-semibold">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                  <PhoneIcon className="h-5 w-5 text-cedar-400" />
                </a>

                <a
                  href={siteConfig.smsHref}
                  className="flex items-center justify-between rounded-[2px] bg-cedar-600 px-5 py-4 text-white transition-colors hover:bg-cedar-700"
                >
                  <div>
                    <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#F4D8C7]">
                      Quick Photo Estimate
                    </span>
                    <span className="mt-0.5 block font-heading text-lg font-semibold">
                      Text Us a Photo: {siteConfig.phoneDisplay}
                    </span>
                  </div>
                  <MessageIcon className="h-5 w-5" />
                </a>
              </div>

              <dl className="divide-y divide-line border-y border-line-strong text-sm">
                <div className="flex justify-between gap-4 py-3">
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
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase text-ink-muted">Hours</dt>
                  <dd className="text-ink">{siteConfig.hours.display}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase text-ink-muted">Area</dt>
                  <dd className="text-right text-ink">
                    {siteConfig.serviceAreaLabel} (All Seattle neighborhoods)
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-mono text-xs uppercase text-ink-muted">License</dt>
                  <dd className="text-right font-mono text-ink">
                    {siteConfig.license.number} ({siteConfig.license.status})
                  </dd>
                </div>
              </dl>
            </div>

            <blockquote className="border-l-2 border-cedar-600 pl-4">
              <p className="font-heading text-lg leading-snug text-ink">
                &ldquo;Konstantin is very responsive and knowledgeable.&rdquo;
              </p>
              <footer className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Allen Lai / Verified Google Review (5.0)
              </footer>
            </blockquote>
          </aside>
        </div>
      </section>
    </>
  );
}
