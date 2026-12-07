import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="pt-20 pb-14 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8">
        <Link
          href="/#work"
          className="text-sm text-[var(--muted)] transition hover:text-[var(--sand)]"
        >
          ← All work
        </Link>
        <p className="mt-6 font-[family-name:var(--font-display)] text-[10px] font-semibold tracking-[0.22em] text-[var(--signal)] uppercase sm:mt-8 sm:text-xs sm:tracking-[0.28em]">
          Case study
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:mt-4 sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-3 text-[var(--sand)]">{project.subtitle}</p>
        <p className="mt-2 text-sm text-[var(--muted)]">{project.period}</p>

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

        <p className="mt-10 text-lg leading-relaxed text-[var(--ink)]">
          {project.summary}
        </p>

        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
            Problem
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--muted)]">
            {project.problem}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
            Approach
          </h2>
          <ul className="mt-4 space-y-3">
            {project.approach.map((item) => (
              <li
                key={item}
                className="border-l-2 border-[var(--signal)] pl-4 leading-relaxed text-[var(--muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
            Outcome
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--muted)]">
            {project.outcome}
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
                {link.label}
              </a>
            ))}
          </section>
        ) : null}

        <div className="mt-16 rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6">
          <p className="text-sm text-[var(--muted)]">
            Want the architecture walkthrough or a short Loom demo? Email{" "}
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
