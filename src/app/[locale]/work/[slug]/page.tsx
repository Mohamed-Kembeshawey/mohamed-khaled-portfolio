import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";
import { getProjectCopy } from "@/i18n/dictionaries/en";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const project = getProject(slug);
  const copy = getProjectCopy(dict, slug);
  if (!project) return {};
  return {
    title: copy?.title ?? project.title,
    description: copy?.summary ?? project.summary,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = await getDictionary(locale);
  const project = getProject(slug);
  const copy = getProjectCopy(dict, slug);
  if (!project || !copy) notFound();

  return (
    <article className="pt-20 pb-14 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8">
        <Link
          href={`/${locale}/#work`}
          className="text-sm text-[var(--muted)] transition hover:text-[var(--sand)]"
        >
          {locale === "ar" ? "→" : "←"} {dict.caseStudy.back}
        </Link>
        <p className="mt-6 font-[family-name:var(--font-display)] text-[10px] font-semibold ltr:tracking-[0.22em] text-[var(--signal)] ltr:uppercase sm:mt-8 sm:text-xs sm:ltr:tracking-[0.28em]">
          {dict.caseStudy.eyebrow}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-[1.25] font-bold ltr:tracking-tight sm:mt-4 sm:text-6xl">
          {copy.title}
        </h1>
        <p className="mt-3 text-[var(--sand)]">{copy.subtitle}</p>
        <p className="mt-2 text-sm text-[var(--muted)]">{copy.period}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[var(--line)] px-2.5 py-1 text-xs tracking-wide text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-10 text-lg leading-[1.75] text-[var(--ink)]">
          {copy.summary}
        </p>

        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl leading-[1.35] font-semibold">
            {dict.caseStudy.problem}
          </h2>
          <p className="mt-4 leading-[1.75] text-[var(--muted)]">
            {copy.problem}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl leading-[1.35] font-semibold">
            {dict.caseStudy.approach}
          </h2>
          <ul className="mt-4 space-y-3">
            {copy.approach.map((item) => (
              <li
                key={item}
                className="border-s-2 border-[var(--signal)] ps-4 leading-[1.75] text-[var(--muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl leading-[1.35] font-semibold">
            {dict.caseStudy.outcome}
          </h2>
          <p className="mt-4 leading-[1.75] text-[var(--muted)]">
            {copy.outcome}
          </p>
        </section>

        {project.links && project.links.length > 0 ? (
          <section className="mt-12 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[var(--sand)] px-5 py-2 text-sm text-[var(--sand)] transition hover:bg-[var(--sand)] hover:text-[var(--bg)]"
              >
                {(copy.linkLabels as Record<string, string>)[link.href] ??
                  link.label}
              </a>
            ))}
          </section>
        ) : null}

        <div className="mt-16 rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6">
          <p className="text-sm text-[var(--muted)]">
            {dict.caseStudy.cta}{" "}
            <a
              href="mailto:mohamed.k.hussein@gmail.com"
              className="text-[var(--sand)] underline-offset-4 hover:underline"
            >
              mohamed.k.hussein@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
