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
    <header className="sticky top-0 z-50 border-b border-line-strong/80 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-left sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[16px] font-semibold tracking-tight text-ink sm:text-[18px]">
              {siteConfig.businessName}
            </span>
            <span className="block truncate font-mono text-[10px] uppercase tracking-[0.01em] text-ink-muted sm:text-[10.5px] sm:tracking-[0.04em]">
              <span className="sm:hidden">Seattle / #{siteConfig.license.number}</span>
              <span className="hidden sm:inline">
                {siteConfig.serviceAreaLabel} / WA #{siteConfig.license.number}
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href !== "/#services" &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13.5px] font-medium tracking-[0.01em] transition-colors ${
                  isActive
                    ? "text-cedar-600 underline decoration-cedar-600 underline-offset-8"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex h-10 items-center gap-2 border border-line-strong bg-surface px-3.5 text-[13.5px] font-semibold text-ink transition-colors hover:border-ink"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-cedar-600" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-[2px] bg-cedar-600 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-cedar-700"
          >
            Free Estimate
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={siteConfig.phoneHref}
            aria-label={`Call ${siteConfig.phoneDisplay}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-[2px] bg-slate-950 px-3 text-xs font-semibold text-white"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-line-strong bg-surface text-ink"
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
          className="border-t border-line bg-surface px-4 pb-5 pt-3 shadow-md md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            <p className="px-2 pb-1.5 pt-1 font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
              Deck Services
            </p>
            {siteConfig.services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                onClick={() => setMenuOpen(false)}
                className="border-t border-line/70 px-2 py-2.5 text-sm font-medium text-ink hover:bg-canvas"
              >
                {service.title}
              </Link>
            ))}
            <div className="my-2 border-t border-line-strong" />
            <Link
              href="/projects"
              onClick={() => setMenuOpen(false)}
              className="px-2 py-2.5 text-sm font-medium text-ink hover:bg-canvas"
            >
              Completed Projects
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="border-t border-line/70 px-2 py-2.5 text-sm font-medium text-ink hover:bg-canvas"
            >
              About {siteConfig.ownerName} &amp; Standards
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="border-t border-line/70 px-2 py-2.5 text-sm font-medium text-ink hover:bg-canvas"
            >
              Request a Free Estimate
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[2px] bg-slate-950 px-3 text-[13px] font-semibold text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-cedar-400" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.smsHref}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[2px] bg-cedar-600 px-3 text-[13px] font-semibold text-white"
            >
              <MessageIcon className="h-3.5 w-3.5" />
              <span>Text a Photo</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
