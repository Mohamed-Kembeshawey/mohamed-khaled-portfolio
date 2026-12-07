import Image from "next/image";
import { SectionReveal } from "@/components/SectionReveal";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

export function Hero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="relative min-h-[100svh] overflow-x-clip pt-14 sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(94,234,212,0.12),transparent_65%)] sm:h-72" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent sm:h-40" />
      <div className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-6xl flex-col px-4 pb-12 pt-10 sm:min-h-[calc(100svh-4rem)] sm:px-8 sm:pb-24 sm:pt-20">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
          <div className="order-1 w-full max-w-[280px] lg:order-2 lg:mt-1 lg:max-w-[340px] lg:shrink-0">
            <SectionReveal delayMs={80}>
              <div className="portrait-frame float-photo relative mx-auto flex w-[220px] flex-col items-center sm:w-[260px] lg:w-[280px]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute top-[42%] left-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,184,150,0.35),rgba(184,164,140,0.12)_50%,transparent_72%)] sm:h-[240px] sm:w-[240px]"
                />

                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute -inset-2 rounded-full border border-[color-mix(in_oklab,var(--sand)_60%,transparent)] sm:-inset-3"
                  />
                  <div
                    aria-hidden
                    className="absolute -inset-4 rounded-full border border-[var(--line)] sm:-inset-6"
                  />

                  <div className="relative h-[170px] w-[170px] overflow-hidden rounded-full border-2 border-[color-mix(in_oklab,var(--sand)_65%,transparent)] bg-[radial-gradient(circle_at_50%_30%,#e4d5c2_0%,#c9b59a_55%,#a89278_100%)] shadow-[0_30px_70px_rgba(0,0,0,0.45)] sm:h-[200px] sm:w-[200px] lg:h-[220px] lg:w-[220px]">
                    <Image
                      src="/profile-v3.png"
                      alt={dict.hero.photoAlt}
                      width={220}
                      height={220}
                      sizes="(max-width: 640px) 170px, (max-width: 1024px) 200px, 220px"
                      className="absolute bottom-[-12%] left-[53%] h-full w-full -translate-x-1/2 object-cover object-[52%_100%]"
                      priority
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
                  </div>
                </div>

                <div className="mt-5 text-center sm:mt-7">
                  <p className="font-[family-name:var(--font-display)] text-lg font-semibold ltr:tracking-tight text-[var(--ink)] sm:text-xl">
                    {dict.hero.fullName}
                  </p>
                  <p className="mt-1 text-[10px] ltr:tracking-[0.18em] text-[var(--sand)] ltr:uppercase sm:text-xs sm:ltr:tracking-[0.2em]">
                    {dict.hero.role}
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>

          <div className="order-2 w-full max-w-4xl text-center lg:order-1 lg:text-start">
            <SectionReveal delayMs={0}>
              <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold ltr:tracking-[0.22em] text-[var(--signal)] ltr:uppercase sm:text-xs sm:ltr:tracking-[0.28em]">
                {dict.hero.eyebrow}
              </p>
            </SectionReveal>

            <SectionReveal delayMs={120}>
              <h1 className="hero-name mt-4 font-[family-name:var(--font-display)] text-4xl leading-[0.92] font-bold ltr:tracking-tight text-[var(--ink)] sm:mt-5 sm:text-7xl md:text-8xl">
                {dict.hero.firstName}
                <span className="block text-[var(--sand)]">
                  {dict.hero.lastName}
                </span>
              </h1>
            </SectionReveal>

            <SectionReveal delayMs={240}>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.75] text-[var(--muted)] sm:mt-8 sm:text-base sm:text-lg lg:mx-0">
                {dict.hero.blurb}
              </p>
            </SectionReveal>

            <SectionReveal delayMs={360}>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 lg:justify-start">
                <a
                  href={`/${locale}/#work`}
                  className="rounded-full bg-[var(--sand)] px-6 py-3 text-center text-sm font-semibold text-[var(--bg)] transition hover:bg-[var(--sand-deep)]"
                >
                  {dict.hero.viewWork}
                </a>
                <a
                  href={`/${locale}/#contact`}
                  className="rounded-full border border-[var(--line)] px-6 py-3 text-center text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--signal)] hover:text-[var(--signal)]"
                >
                  {dict.hero.contact}
                </a>
                <a
                  href="/Mohamed-Khaled-CV.pdf"
                  download
                  className="rounded-full border border-[var(--line)] px-6 py-3 text-center text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--sand)] hover:text-[var(--sand)]"
                >
                  {dict.hero.downloadCv}
                </a>
              </div>
            </SectionReveal>

            <div className="signal-line mx-auto mt-10 h-px w-full max-w-xs bg-gradient-to-r from-[var(--signal)] via-[var(--sand)] to-transparent sm:mt-16 sm:max-w-md lg:mx-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
