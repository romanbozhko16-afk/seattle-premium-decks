import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import {
  BrandMark,
  MessageIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-[#E5E8EB]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Business Identity */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <div>
                <span className="block font-heading text-base font-extrabold text-white">
                  {siteConfig.businessName}
                </span>
                <span className="block text-xs text-[#B6C0C8]">
                  {siteConfig.basedInLabel}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#C2CBD2]">
              Local Seattle deck builder crafting Western Red Cedar decks, Trex and
              TimberTech composite builds, structural replacements, stairs, and
              railings built for Pacific Northwest rain.
            </p>
            <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#E5E8EB]">
              <ShieldCheckIcon className="h-4 w-4 shrink-0 text-cedar-400" />
              <span>
                WA License{" "}
                <strong className="font-mono text-white">
                  #{siteConfig.license.number}
                </strong>
              </span>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Deck Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C2CBD2]">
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
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Seattle Neighborhoods
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#C2CBD2]">
              {siteConfig.neighborhoods.map((neighborhood) => (
                <li key={neighborhood.name}>{neighborhood.name}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="space-y-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2.5 font-bold text-white transition-colors hover:text-cedar-400"
              >
                <PhoneIcon className="h-4 w-4 text-cedar-400" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.smsHref}
                className="flex items-center gap-2.5 text-[#D1D8DE] transition-colors hover:text-white"
              >
                <MessageIcon className="h-4 w-4 text-cedar-400" />
                <span>Text Us a Photo for a Fast Quote</span>
              </a>
              <p>
                <a
                  href={siteConfig.emailHref}
                  className="text-[#C2CBD2] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="text-xs text-[#9EA9B3]">
                {siteConfig.serviceAreaLabel} &middot; {siteConfig.hours.display}
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/5 p-3.5">
              <div className="flex items-center gap-1 text-amber-400">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <StarIcon key={idx} className="h-4 w-4" />
                ))}
                <span className="ml-1.5 text-xs font-bold text-white">
                  5.0 Verified Rating
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#C2CBD2]">
                5.0 on Google ({siteConfig.ratings.google.count} reviews) &middot; 5.0
                on Thumbtack ({siteConfig.ratings.thumbtack.count} reviews)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9EA9B3] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {siteConfig.businessName}. {siteConfig.serviceAreaLabel}.{" "}
            {siteConfig.license.status} (WA #{siteConfig.license.number}).
          </p>
          <div className="flex flex-wrap items-center gap-4">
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
