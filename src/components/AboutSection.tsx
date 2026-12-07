import { SectionReveal } from "@/components/SectionReveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function AboutSection({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[var(--line)] py-14 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionReveal delayMs={0}>
            <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold ltr:tracking-[0.22em] text-[var(--signal)] ltr:uppercase sm:text-xs sm:ltr:tracking-[0.28em]">
              {dict.about.eyebrow}
            </p>
          </SectionReveal>
          <SectionReveal delayMs={120}>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-[1.35] font-bold ltr:tracking-tight sm:mt-4 sm:text-5xl">
              {dict.about.title}
            </h2>
          </SectionReveal>
          <SectionReveal delayMs={240}>
            <p className="mt-5 max-w-xl text-sm leading-[1.75] text-[var(--muted)] sm:mt-6 sm:text-base">
              {dict.about.p1}
            </p>
          </SectionReveal>
          <SectionReveal delayMs={360}>
            <p className="mt-4 max-w-xl text-sm leading-[1.75] text-[var(--muted)] sm:text-base">
              {dict.about.p2}
            </p>
          </SectionReveal>
        </div>
        <SectionReveal delayMs={480}>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 sm:p-8">
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--sand)] sm:text-lg">
              {dict.about.focusTitle}
            </h3>
            <ul className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
              {dict.about.focus.map((item) => (
                <li
                  key={item}
                  className="border-b border-[var(--line)] pb-3 text-sm text-[var(--ink)] last:border-b-0 last:pb-0 sm:pb-4"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
