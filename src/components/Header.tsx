"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contactConfig } from "@/data/contactConfig";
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
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 text-left"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <span className="truncate font-heading text-[16px] font-bold tracking-tight text-ink sm:text-[17.5px]">
            {contactConfig.businessName}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {contactConfig.navigation.map((item) => {
            const isActive =
              item.href !== "/#services" &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-cedar-600" : "text-ink-secondary hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={contactConfig.phoneHref}
            data-cta="call-header"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-line bg-white px-3.5 text-sm font-semibold text-ink transition-colors hover:border-cedar-600/50 hover:text-cedar-600"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-cedar-600" />
            <span>{contactConfig.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            data-cta="estimate-header"
            className="cta-heartbeat inline-flex h-10 items-center justify-center rounded-md bg-cedar-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-cedar-700"
          >
            Free Estimate
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={contactConfig.phoneHref}
            data-cta="call-mobile-header"
            aria-label={`Call ${contactConfig.phoneDisplay}`}
            className="cta-heartbeat inline-flex h-9 items-center gap-1.5 rounded-md bg-cedar-600 px-3 text-xs font-semibold text-white"
          >
            <PhoneIcon className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-white text-ink"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-line bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {contactConfig.serviceLinks.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line/70 px-1 py-2.5 text-sm font-medium text-ink"
              >
                {service.title}
              </Link>
            ))}
            <Link
              href="/projects"
              onClick={() => setMenuOpen(false)}
              className="border-b border-line/70 px-1 py-2.5 text-sm font-medium text-ink"
            >
              Projects
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="border-b border-line/70 px-1 py-2.5 text-sm font-medium text-ink"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="px-1 py-2.5 text-sm font-medium text-ink"
            >
              Free Estimate
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={contactConfig.phoneHref}
              data-cta="call-mobile-drawer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-slate-950 px-3 text-[13px] font-semibold text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-cedar-400" />
              <span>{contactConfig.phoneDisplay}</span>
            </a>
            <a
              href={contactConfig.smsHref}
              data-cta="sms-mobile-drawer"
              className="cta-heartbeat inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-cedar-600 px-3 text-[13px] font-semibold text-white"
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
