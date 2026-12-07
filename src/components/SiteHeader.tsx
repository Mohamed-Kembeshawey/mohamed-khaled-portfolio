"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

export function SiteHeader({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: `/${locale}/#work`, label: dict.nav.work },
    { href: `/${locale}/#about`, label: dict.nav.about },
    { href: `/${locale}/#contact`, label: dict.nav.contact },
  ];

  const switchedLocale = locale === "en" ? "ar" : "en";
  const switchedPath = pathname.replace(`/${locale}`, `/${switchedLocale}`) || `/${switchedLocale}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_78%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
        <Link
          href={`/${locale}`}
          className={`font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--ink)] sm:text-sm ${
            locale === "ar"
              ? "tracking-normal"
              : "tracking-[0.14em] uppercase sm:tracking-[0.18em]"
          }`}
          onClick={() => setOpen(false)}
        >
          {dict.hero.firstName}
          <span className="text-[var(--sand)]"> {dict.hero.lastName}</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-[var(--muted)] md:flex lg:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--sand)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={switchedPath}
            className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs tracking-wide text-[var(--ink)] transition hover:border-[var(--sand)] hover:text-[var(--sand)]"
            hrefLang={switchedLocale}
          >
            {locale === "en" ? dict.nav.langAr : dict.nav.langEn}
          </Link>
          <a
            href="mailto:mohamed.k.hussein@gmail.com"
            className="rounded-full border border-[var(--sand)] px-4 py-1.5 text-[var(--sand)] transition hover:bg-[var(--sand)] hover:text-[var(--bg)]"
          >
            {dict.nav.hire}
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={switchedPath}
            className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs tracking-wide text-[var(--ink)]"
            hrefLang={switchedLocale}
          >
            {locale === "en" ? dict.nav.langAr : dict.nav.langEn}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)]"
            aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-current transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-full bg-current transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-px w-full bg-current transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_94%,transparent)] px-4 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-sm text-[var(--ink)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--sand)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:mohamed.k.hussein@gmail.com"
              className="mt-2 rounded-full border border-[var(--sand)] px-4 py-3 text-center text-sm text-[var(--sand)]"
              onClick={() => setOpen(false)}
            >
              {dict.nav.hire}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
