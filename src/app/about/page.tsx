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

const STANDARDS = [
  {
    code: "01",
    title: "Waterproofed Ledger Boards",
    detail:
      "Peel-and-stick membrane, metal Z-flashing tucked behind house siding, and code-compliant structural lags or bolts.",
  },
  {
    code: "02",
    title: "Butyl Joist Tape on Every Frame",
    detail:
      "Joists, beams, and stair stringers are taped to seal screw holes against Seattle rainwater.",
  },
  {
    code: "03",
    title: "Corrosion-Resistant Hardware",
    detail:
      "Hot-dip galvanized and stainless Simpson Strong-Tie connectors built for damp Pacific Northwest air.",
  },
  {
    code: "04",
    title: "Clean Lines & Daily Cleanup",
    detail:
      "Tight mitered borders, plumb railing posts, and magnet sweeps every day so your yard stays safe.",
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

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted"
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

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="font-heading text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-[2.75rem]">
              About {siteConfig.ownerName} &amp; {siteConfig.businessName}
            </h1>
            <p className="text-base leading-relaxed text-ink-secondary">
              When you call or text {siteConfig.businessName}, you talk directly with{" "}
              {siteConfig.ownerName}. The builder who inspects your yard and writes
              your itemized estimate is the same person overseeing your footings,
              flashing, and finished railings.
            </p>
            <p className="text-base leading-relaxed text-ink-secondary">
              We work strictly across Seattle, WA so scheduling stays predictable
              and our knowledge of local soil, shade, rain drainage, and Seattle
              SDCI deck permits stays sharp.
            </p>

            <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase text-ink-muted">
                  WA License
                </p>
                <p className="mt-1 font-mono text-base font-medium text-ink">
                  {siteConfig.license.number}
                </p>
                <a
                  href={siteConfig.license.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-xs font-semibold text-cedar-700 underline underline-offset-4 hover:text-ink"
                >
                  Verify on WA L&amp;I
                </a>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase text-ink-muted">
                  Verified Ratings
                </p>
                <p className="mt-1 text-base font-semibold text-ink">
                  5.0 Google ({siteConfig.ratings.google.count}) &middot; 5.0
                  Thumbtack ({siteConfig.ratings.thumbtack.count})
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {siteConfig.license.status}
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
              label="Seattle, WA"
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Build Standards */}
      <section className="border-t border-line bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
            How We Frame for Seattle Rain
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map((item) => (
              <div key={item.title} className="border-t border-line-strong pt-4">
                <span className="font-mono text-xs text-cedar-600">
                  {item.code}
                </span>
                <h3 className="mt-2 font-heading text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3.5 border-t border-line pt-8">
            <a
              href={siteConfig.phoneHref}
              className="cta-heartbeat inline-flex h-11 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.smsHref}
              className="cta-heartbeat inline-flex h-11 items-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <MessageIcon className="h-4 w-4 text-cedar-400" />
              <span>Text a Photo</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
