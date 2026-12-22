import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { EstimateForm } from "@/components/EstimateForm";
import {
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/Icons";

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

      <section className="border-b border-slate-800 bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#B6C0C8]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-white">Contact</li>
            </ol>
          </nav>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Request a Free Seattle Deck Estimate
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#D0D7DD]">
            Fill out the quick form below with optional yard photos, or call or text{" "}
            {siteConfig.phoneDisplay} to speak directly with {siteConfig.ownerName}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Estimate Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-8">
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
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

          {/* Direct Phone, Text & Service Area Info */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-line bg-surface p-6 shadow-2xs">
              <h2 className="font-heading text-lg font-bold text-ink">
                Call or Text Directly
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Want the fastest answer? Text 2 or 3 photos of your yard or current
                deck along with your Seattle neighborhood.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3.5 rounded-lg bg-slate-950 px-4 py-3.5 text-white transition-colors hover:bg-slate-800"
                >
                  <PhoneIcon className="h-5 w-5 shrink-0 text-cedar-400" />
                  <div>
                    <span className="block text-xs text-[#C2CBD2]">Call Now</span>
                    <span className="block font-heading text-lg font-extrabold">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.smsHref}
                  className="flex items-center gap-3.5 rounded-lg bg-cedar-600 px-4 py-3.5 text-white transition-colors hover:bg-cedar-700"
                >
                  <MessageIcon className="h-5 w-5 shrink-0" />
                  <div>
                    <span className="block text-xs text-[#F5D6C4]">
                      Quick Photo Estimate
                    </span>
                    <span className="block font-heading text-base font-bold">
                      Text Us a Photo ({siteConfig.phoneDisplay})
                    </span>
                  </div>
                </a>
              </div>

              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div>
                  <dt className="font-semibold text-ink">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={siteConfig.emailHref}
                      className="text-ink-secondary underline decoration-line-strong underline-offset-4 hover:text-cedar-600"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Hours</dt>
                  <dd className="mt-0.5 text-ink-secondary">
                    {siteConfig.hours.display}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Service Area</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-ink-secondary">
                    <MapPinIcon className="h-4 w-4 shrink-0 text-cedar-600" />
                    <span>{siteConfig.serviceAreaLabel} (All Seattle neighborhoods)</span>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Washington License</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-ink-secondary">
                    <ShieldCheckIcon className="h-4 w-4 shrink-0 text-pine-700" />
                    <span>
                      <span className="font-mono font-semibold text-ink">
                        {siteConfig.license.number}
                      </span>{" "}
                      ({siteConfig.license.status})
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-line bg-surface-muted p-6">
              <div className="flex items-center gap-1 text-amber-500">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <StarIcon key={idx} className="h-4 w-4" />
                ))}
                <span className="ml-1.5 text-sm font-bold text-ink">
                  5.0 Verified Local Rating
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                &ldquo;Konstantin is very responsive and knowledgeable.&rdquo;
              </p>
              <p className="mt-1.5 text-xs font-semibold text-ink-muted">
                Allen Lai, Verified Google Review
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
