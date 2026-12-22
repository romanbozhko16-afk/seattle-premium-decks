"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import {
  BrandMark,
  CloseIcon,
  MenuIcon,
  MessageIcon,
  PhoneIcon,
} from "@/components/Icons";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-left sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[15px] font-extrabold tracking-tight text-ink sm:text-[17px]">
              {siteConfig.businessName}
            </span>
            <span className="block truncate text-[11px] font-medium text-ink-muted">
              <span className="sm:hidden">Seattle, WA &middot; #{siteConfig.license.number}</span>
              <span className="hidden sm:inline">
                {siteConfig.serviceAreaLabel} &middot; WA #{siteConfig.license.number}
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href !== "/#services" &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-cedar-600"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-canvas px-3.5 text-sm font-bold text-ink transition-colors hover:border-slate-900 hover:bg-surface-muted"
          >
            <PhoneIcon className="h-4 w-4 text-cedar-600" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-cedar-600 px-4 text-sm font-bold text-white shadow-xs transition-colors hover:bg-cedar-700"
          >
            Free Estimate
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={siteConfig.phoneHref}
            aria-label={`Call ${siteConfig.phoneDisplay}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-slate-950 px-3 text-xs font-bold text-white"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-cedar-400" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong bg-surface text-ink"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-line bg-surface px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <p className="px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Deck Services
            </p>
            {siteConfig.services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted"
              >
                {service.title}
              </Link>
            ))}
            <div className="my-2 border-t border-line" />
            <Link
              href="/projects"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted"
            >
              Completed Projects
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted"
            >
              About Konstantin & Standards
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted"
            >
              Request a Free Estimate
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 text-sm font-bold text-white"
            >
              <PhoneIcon className="h-4 w-4 text-cedar-400" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.smsHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-cedar-600 px-3 text-sm font-bold text-white"
            >
              <MessageIcon className="h-4 w-4" />
              <span>Text a Photo</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
