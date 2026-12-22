import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { BrandMark, MessageIcon, PhoneIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-[#DEDBD4]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Business Identity */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <div>
                <span className="block font-heading text-lg font-semibold text-white">
                  {siteConfig.businessName}
                </span>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#A9B3AE]">
                  {siteConfig.basedInLabel}
                </span>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#C2C9C5]">
              Residential deck builder strictly serving Seattle, WA. Western Red
              Cedar builds, Trex and TimberTech composite decks, full tear-outs,
              stairs, and railings built for Pacific Northwest rain.
            </p>
            <p className="border-t border-white/15 pt-3 font-mono text-xs text-[#D8D1C4]">
              WA Contractor License #{siteConfig.license.number} ({siteConfig.license.status})
            </p>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-cedar-400">
              Deck Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C9D0CC]">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-white"
                >
                  Seattle Deck Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About {siteConfig.ownerName}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Seattle Neighborhoods */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-cedar-400">
              Seattle Areas
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#C9D0CC] lg:grid-cols-1">
              {siteConfig.neighborhoods.slice(0, 8).map((neighborhood) => (
                <li key={neighborhood.name}>{neighborhood.name}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-cedar-400">
              Direct Contact
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 font-heading text-lg font-semibold text-white transition-colors hover:text-cedar-400"
              >
                <PhoneIcon className="h-4 w-4 text-cedar-400" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                className="flex items-center gap-2 text-[#D5DBD8] transition-colors hover:text-white"
              >
                <MessageIcon className="h-4 w-4 text-cedar-400" />
                <span>Text yard photos for a fast quote</span>
              </a>
              <p>
                <a
                  href={siteConfig.emailHref}
                  className="text-[#C2C9C5] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="font-mono text-[11px] text-[#9EA8A3]">
                {siteConfig.serviceAreaLabel} / {siteConfig.hours.display}
              </p>
            </div>

            <div className="border-t border-white/15 pt-3 text-xs text-[#C2C9C5]">
              <p className="font-semibold text-white">5.0 Verified Rating</p>
              <p className="mt-1">
                Google 5.0 ({siteConfig.ratings.google.count} reviews) &middot; Thumbtack
                5.0 ({siteConfig.ratings.thumbtack.count} reviews)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#9EA8A3] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {siteConfig.businessName}. {siteConfig.serviceAreaLabel}.{" "}
            {siteConfig.license.status} (WA #{siteConfig.license.number}).
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={siteConfig.license.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Verify WA L&amp;I License
            </a>
            <Link href="/contact" className="hover:text-white">
              Free Estimate
            </Link>
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/llms.txt`}
              className="hover:text-white"
            >
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
