import Link from "next/link";
import { projects } from "@/data/projects";
import { SectionReveal } from "@/components/SectionReveal";
import { getProjectCopy, type Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

export function WorkSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-[var(--line)] py-14 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold ltr:tracking-[0.22em] text-[var(--signal)] ltr:uppercase sm:text-xs sm:ltr:tracking-[0.28em]">
            {dict.work.eyebrow}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-[1.35] font-bold ltr:tracking-tight sm:mt-4 sm:text-5xl">
            {dict.work.title}
          </h2>
        </div>

        <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)] sm:mt-14">
          {projects.map((project, index) => {
            const copy = getProjectCopy(dict, project.slug);
            return (
              <li key={project.slug}>
                <SectionReveal delayMs={index * 90}>
                  <Link
                    href={`/${locale}/work/${project.slug}`}
                    className="group grid gap-3 py-6 transition sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-4 sm:py-8"
                  >
                    <span className="font-mono text-sm text-[var(--muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold ltr:tracking-tight text-[var(--ink)] transition group-hover:text-[var(--sand)] sm:text-2xl">
                        {copy?.title ?? project.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-[1.75] text-[var(--muted)] sm:text-base">
                        {copy?.summary ?? project.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[var(--line)] px-2 py-1 text-[11px] tracking-wide text-[var(--muted)] sm:px-2.5 sm:text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-[var(--sand)] transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      {dict.work.caseStudy} {locale === "ar" ? "←" : "→"}
                    </span>
                  </Link>
                </SectionReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
