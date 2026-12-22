import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ABOUT_IMAGE } from "@/data/projects";
import { getProjectImageSrc, hasProjectImage } from "@/lib/media";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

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
    code: "01",
    title: "Ledger Board & House Waterproofing First",
    detail:
      "Water intrusion behind a ledger board causes the costliest home repairs in Seattle. We install peel-and-stick flashing tape, metal Z-flashing tucked properly behind house siding, and code-compliant structural lags or bolts.",
  },
  {
    code: "02",
    title: "Butyl Joist Tape on Every Build",
    detail:
      "Rainwater sits on top of horizontal joists and drips down screw threads. Taping joists, beams, and stair stringers seals fasteners and adds years to the substructure underneath cedar or composite decking.",
  },
  {
    code: "03",
    title: "Corrosion-Resistant Hardware",
    detail:
      "We use hot-dip galvanized or stainless structural connectors, Simpson Strong-Tie joist hangers, and stainless or exterior-rated fasteners built for damp Pacific Northwest air.",
  },
  {
    code: "04",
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

      {/* Editorial Header */}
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
              <li className="text-ink">About</li>
            </ol>
          </nav>

          <h1 className="font-heading text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-[2.75rem]">
            About {siteConfig.ownerName} &amp; {siteConfig.businessName}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Locally owned in Seattle, WA. No commissioned salespeople, no surprise
            subcontractors, and no shortcuts hidden beneath your deck boards.
          </p>
        </div>
      </section>

      {/* Owner Story & Photo */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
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

            {/* Credentials Ledger */}
            <div className="grid gap-6 border-t border-line-strong pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                  WA Contractor License
                </p>
                <p className="mt-1 font-mono text-lg font-medium text-ink">
                  {siteConfig.license.number}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {siteConfig.license.status}
                </p>
                <a
                  href={siteConfig.license.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-block text-xs font-semibold text-cedar-700 underline decoration-cedar-600/40 underline-offset-4 hover:text-ink"
                >
                  Verify on WA L&amp;I website
                </a>
              </div>

              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                  Verified Local Ratings
                </p>
                <p className="mt-1 font-heading text-xl font-semibold text-ink">
                  5.0 Stars Across 23 Reviews
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  5.0 on Google ({siteConfig.ratings.google.count} reviews) &middot;
                  5.0 on Thumbtack ({siteConfig.ratings.thumbtack.count} reviews)
                </p>
                <p className="mt-2.5 text-xs text-ink-muted">
                  Repeat homeowners across Seattle
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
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
      </section>

      {/* Craftsmanship Standards (Ruled Architectural Ledger) */}
      <section className="border-y border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                Framing &amp; Moisture Standards Built for Seattle
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Almost any deck looks clean on day one. The real difference shows up
                after five Seattle winters. Here is what we refuse to cut corners on.
              </p>
            </div>

            <div className="divide-y divide-line border-y border-line-strong lg:col-span-8">
              {BUILD_STANDARDS.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-[11px] text-cedar-600">
                      {item.code}
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-secondary sm:col-span-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Direct CTA Band */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="bg-slate-950 p-8 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-7">
              <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
                Talk Directly With {siteConfig.ownerName} About Your Deck
              </h2>
              <p className="text-sm leading-relaxed text-[#C7CFCA] sm:text-base">
                Free on-site estimates across Seattle, WA with a clear written scope.
                Call directly or text photos of your space for quick initial feedback.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                className="inline-flex h-12 items-center gap-2 rounded-[2px] border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white/50"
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
