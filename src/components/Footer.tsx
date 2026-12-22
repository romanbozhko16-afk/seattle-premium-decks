import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { BrandMark } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-[#D8D5CE]">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="space-y-2.5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="font-heading text-base font-bold text-white">
                {siteConfig.businessName}
              </span>
            </Link>
            <p className="text-sm text-[#AEB8B3]">
              <a href={siteConfig.phoneHref} className="font-semibold text-white hover:text-cedar-400">
                {siteConfig.phoneDisplay}
              </a>
              <span className="mx-2 text-white/30">&middot;</span>
              <a href={siteConfig.emailHref} className="hover:text-white">
                {siteConfig.email}
              </a>
            </p>
            <p className="text-xs text-[#9AA5A0]">
              <a
                href={siteConfig.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {siteConfig.address.full}
              </a>
            </p>
            <p className="text-xs text-[#8D9893]">
              {siteConfig.serviceAreaLabel} &middot; WA #{siteConfig.license.number} (
              {siteConfig.license.status})
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-[#C2C9C5]">
            <ul className="space-y-1.5">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link href={service.href} className="hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-1.5">
              <li>
                <Link href="/projects" className="hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Free Estimate
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.license.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Verify WA License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-1 border-t border-white/10 pt-4 text-xs text-[#8D9893] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {siteConfig.businessName}</p>
          <p>{siteConfig.hours.display}</p>
        </div>
      </div>
    </footer>
  );
}
