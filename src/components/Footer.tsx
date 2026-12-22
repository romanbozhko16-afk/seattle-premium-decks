import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { BrandMark } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-[#D8D5CE]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-7 w-7 shrink-0" />
              <span className="font-heading text-lg font-semibold text-white">
                {siteConfig.businessName}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#AEB8B3]">
              Custom cedar and composite deck builder based in Seattle, WA. WA
              License #{siteConfig.license.number} ({siteConfig.license.status}).
            </p>
            <p className="text-sm font-semibold text-white">
              <a href={siteConfig.phoneHref} className="hover:text-cedar-400">
                {siteConfig.phoneDisplay}
              </a>
              <span className="mx-2 text-white/30">&middot;</span>
              <a
                href={siteConfig.emailHref}
                className="font-normal text-[#C2C9C5] hover:text-white"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-cedar-400">
              Services
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#C2C9C5]">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link href={service.href} className="hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-cedar-400">
              Company
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#C2C9C5]">
              <li>
                <Link href="/projects" className="hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About {siteConfig.ownerName}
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
              <li>
                <a
                  href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/llms.txt`}
                  className="hover:text-white"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-[#8D9893] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {siteConfig.businessName}. {siteConfig.serviceAreaLabel}. 5.0
            Google ({siteConfig.ratings.google.count}) &middot; 5.0 Thumbtack (
            {siteConfig.ratings.thumbtack.count}).
          </p>
          <p>{siteConfig.hours.display}</p>
        </div>
      </div>
    </footer>
  );
}
