import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ABOUT_IMAGE } from "@/data/projects";
import { getProjectImageSrc, hasProjectImage } from "@/lib/media";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import {
  CheckCircleIcon,
  MessageIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Konstantin & Build Standards | WA Lic #SEATTPD749L2",
  description:
    "Meet Konstantin and Seattle Premium Decks. Licensed, bonded, and insured Seattle deck builder (#SEATTPD749L2) rated 5.0 stars on Google and Thumbtack.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Seattle Premium Decks | Local Seattle Deck Builder",
    description:
      "Locally owned Seattle deck contractor focused on solid framing, moisture protection, and honest written estimates. WA License #SEATTPD749L2.",
    url: "/about",
  },
};

const BUILD_STANDARDS = [
  {
    title: "Ledger Board & House Waterproofing First",
    detail:
      "Water intrusion behind a ledger board causes the costliest home repairs in Seattle. We install peel-and-stick flashing tape, metal Z-flashing tucked properly behind house siding, and code-compliant structural lags or bolts.",
  },
  {
    title: "Butyl Joist Tape on Every Build",
    detail:
      "Rainwater sits on top of horizontal joists and drips down screw threads. Taping joists, beams, and stair stringers seals fasteners and adds years to the substructure underneath cedar or composite decking.",
  },
  {
    title: "Corrosion-Resistant Hardware",
    detail:
      "We use hot-dip galvanized or stainless structural connectors, Simpson Strong-Tie joist hangers, and stainless or exterior-rated fasteners built for damp Pacific Northwest air.",
  },
  {
    title: "Clean Cuts, Straight Lines & Jobsite Respect",
    detail:
      "Mitered picture-frame corners, aligned board seams, plumb railing posts, and daily sweep-ups so your backyard stays safe for kids and pets while we build.",
  },
];

export default function AboutPage() {
  const aboutImgExists = hasProjectImage(ABOUT_IMAGE.filename);
  const aboutImgSrc = getProjectImageSrc(ABOUT_IMAGE.filename);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ])}
      />

      {/* Top Banner */}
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
              <li className="font-semibold text-white">About</li>
            </ol>
          </nav>

          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            About {siteConfig.ownerName} &amp; {siteConfig.businessName}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#D0D7DD]">
            Locally owned in Seattle, WA. No commissioned salespeople, no surprise
            subcontractors, and no shortcuts hidden beneath your deck boards.
          </p>
        </div>
      </section>

      {/* Owner Story & Photo */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Direct Work With the Builder Who Quotes Your Deck
            </h2>
            <p className="text-base leading-relaxed text-ink-secondary">
              When you call or text {siteConfig.businessName}, you talk directly with{" "}
              {siteConfig.ownerName}. The person who walks your yard, checks your
              existing framing, and writes your itemized estimate is the same builder
              overseeing your footings, ledger waterproofing, and finished railings.
            </p>
            <p className="text-base leading-relaxed text-ink-secondary">
              We focus strictly on Seattle neighborhoods: from sloped lots in Queen
              Anne and West Seattle to tight Craftsman backyards in Ballard,
              Wallingford, Capitol Hill, and Ravenna. Working only in Seattle lets us
              keep schedules tight, respond fast, and build specifically for local
              rain, shade, soil conditions, and Seattle SDCI permit standards.
            </p>

            {/* Credentials Box */}
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2 text-pine-700">
                  <ShieldCheckIcon className="h-5 w-5" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-ink">
                    WA Contractor License
                  </h3>
                </div>
                <p className="mt-2 font-mono text-lg font-bold text-ink">
                  {siteConfig.license.number}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {siteConfig.license.status}
                </p>
                <a
                  href={siteConfig.license.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-bold text-cedar-600 underline underline-offset-4 hover:text-cedar-700"
                >
                  Verify on WA L&amp;I website
                </a>
              </div>

              <div className="rounded-xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2 text-amber-500">
                  <StarIcon className="h-5 w-5" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-ink">
                    Verified 5.0 Ratings
                  </h3>
                </div>
                <p className="mt-2 font-heading text-lg font-bold text-ink">
                  5.0 Stars Across 23 Reviews
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  5.0 on Google ({siteConfig.ratings.google.count} reviews) &middot;
                  5.0 on Thumbtack ({siteConfig.ratings.thumbtack.count} reviews)
                </p>
                <p className="mt-3 text-xs font-medium text-ink-muted">
                  Repeat clients across Seattle neighborhoods
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-line shadow-sm">
              <ProjectPhotoSlot
                src={aboutImgSrc}
                filename={ABOUT_IMAGE.filename}
                alt={ABOUT_IMAGE.alt}
                hasImage={aboutImgExists}
                label="Based in Seattle, WA"
                subtitle={`Recommended: ${ABOUT_IMAGE.recommendedSize}`}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Standards */}
      <section className="border-y border-line bg-surface-muted py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-cedar-600">
              How We Build
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Framing &amp; Moisture Standards That Last in Seattle
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Almost any deck looks decent on day one. The real difference shows up
              after five Seattle winters. Here is what we refuse to cut corners on.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {BUILD_STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-line bg-surface p-6 shadow-2xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-pine-700" />
                  <div>
                    <h3 className="font-heading text-base font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews & CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-line bg-slate-950 p-8 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                Talk Directly With {siteConfig.ownerName} About Your Deck
              </h2>
              <p className="text-sm leading-relaxed text-[#D0D7DD] sm:text-base">
                Free on-site estimates across Seattle, WA with a clear written scope.
                Call directly or text photos of your space for quick initial feedback.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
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
                <span>Text a Photo</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
