"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_78%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.14em] text-[var(--ink)] uppercase sm:text-sm sm:tracking-[0.18em]"
          onClick={() => setOpen(false)}
        >
          Mohamed<span className="text-[var(--sand)]"> Khaled</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--sand)]"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="mailto:mohamed.k.hussein@gmail.com"
            className="rounded-full border border-[var(--sand)] px-4 py-1.5 text-[var(--sand)] transition hover:bg-[var(--sand)] hover:text-[var(--bg)]"
          >
            Hire me
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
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
              Hire me
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
