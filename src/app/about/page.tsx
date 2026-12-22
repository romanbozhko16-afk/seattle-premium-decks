import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { ABOUT_IMAGE } from "@/data/projects";
import { buildPageMetadata } from "@/lib/metadata";
import { getProjectImageSrc, hasProjectImage } from "@/lib/media";
import { buildAboutPageSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ProjectPhotoSlot } from "@/components/ProjectPhotoSlot";
import { MessageIcon, PhoneIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "About Konstantin & Build Standards | WA Lic #SEATTPD749L2",
  description:
    "Meet Konstantin and Seattle Premium Decks. Licensed, bonded, and insured Seattle deck builder (#SEATTPD749L2) rated 5.0 stars on Google and Thumbtack.",
  path: "/about",
  ogTitle: "About Seattle Premium Decks | Local Seattle Deck Builder",
  ogDescription:
    "Locally owned Seattle deck contractor focused on solid framing, moisture protection, and honest written estimates. WA License #SEATTPD749L2.",
  imageFilename: ABOUT_IMAGE.filename,
  imageAlt: ABOUT_IMAGE.alt,
});

const STANDARDS = [
  {
    title: "Waterproofed Ledger Boards",
    detail:
      "Peel-and-stick membrane, metal Z-flashing tucked behind house siding, and code-compliant structural lags or bolts.",
  },
  {
    title: "Butyl Joist Tape on Every Frame",
    detail:
      "Joists, beams, and stair stringers are taped to seal screw holes against Seattle rainwater.",
  },
  {
    title: "Corrosion-Resistant Hardware",
    detail:
      "Hot-dip galvanized and stainless Simpson Strong-Tie connectors built for damp Pacific Northwest air.",
  },
  {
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
      <JsonLd data={buildAboutPageSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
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
            <li className="text-ink">About Us</li>
          </ol>
        </nav>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-[2.75rem]">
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
              <div className="rounded-lg border border-line bg-surface-muted/50 p-4">
                <p className="text-xs font-semibold text-ink-muted">
                  WA Contractor License
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-ink">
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

              <div className="rounded-lg border border-line bg-surface-muted/50 p-4">
                <p className="text-xs font-semibold text-ink-muted">
                  Seattle Office &amp; Ratings
                </p>
                <p className="mt-1 font-heading text-base font-bold text-ink">
                  5.0 Google ({siteConfig.ratings.google.count}) &middot; 5.0
                  Thumbtack ({siteConfig.ratings.thumbtack.count})
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  <a
                    href={siteConfig.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink"
                  >
                    {siteConfig.address.full}
                  </a>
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
              priority
            />
          </div>
        </div>
      </section>

      {/* Build Standards */}
      <section className="border-t border-line bg-surface-muted py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            How We Frame for Seattle Rain
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-line bg-white p-5"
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

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.phoneHref}
              data-cta="call-about-cta"
              className="cta-heartbeat inline-flex h-11 items-center gap-2 rounded-md bg-cedar-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              data-cta="estimate-about-cta"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
            >
              <span>Free Estimate</span>
            </Link>
            <a
              href={siteConfig.smsHref}
              data-cta="sms-about-cta"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600 hover:text-cedar-600"
            >
              <MessageIcon className="h-4 w-4 text-cedar-600" />
              <span>Text Us a Photo</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
