import { SectionReveal } from "@/components/SectionReveal";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function ContactSection({ dict }: { dict: Dictionary }) {
  const links: {
    label: string;
    value: string;
    href: string;
    download?: boolean;
    ltr?: boolean;
  }[] = [
    {
      label: dict.contact.email,
      value: "mohamed.k.hussein@gmail.com",
      href: "mailto:mohamed.k.hussein@gmail.com",
      ltr: true,
    },
    {
      label: dict.contact.linkedin,
      value: "linkedin.com/in/mohamed-kembeshawey",
      href: "https://linkedin.com/in/mohamed-kembeshawey",
      ltr: true,
    },
    {
      label: dict.contact.github,
      value: "github.com/Mohamed-Kembeshawey",
      href: "https://github.com/Mohamed-Kembeshawey",
      ltr: true,
    },
    {
      label: dict.contact.phone,
      value: "+966 50 748 8396",
      href: "tel:+966507488396",
      ltr: true,
    },
    {
      label: dict.contact.cv,
      value: dict.contact.downloadPdf,
      href: "/Mohamed-Khaled-CV.pdf",
      download: true,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--line)] py-14 sm:scroll-mt-24 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <SectionReveal delayMs={0}>
          <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold ltr:tracking-[0.22em] text-[var(--signal)] ltr:uppercase sm:text-xs sm:ltr:tracking-[0.28em]">
            {dict.contact.eyebrow}
          </p>
        </SectionReveal>
        <SectionReveal delayMs={120}>
          <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-2xl leading-[1.35] font-bold ltr:tracking-tight sm:mt-4 sm:text-5xl">
            {dict.contact.title}
          </h2>
        </SectionReveal>
        <SectionReveal delayMs={240}>
          <div className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                download={link.download || undefined}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="group rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4 transition hover:border-[var(--sand)] sm:p-6"
              >
                <div className="text-[10px] ltr:tracking-[0.18em] text-[var(--muted)] ltr:uppercase sm:text-xs sm:ltr:tracking-[0.2em]">
                  {link.label}
                </div>
                <div
                  dir={link.ltr ? "ltr" : undefined}
                  className={`mt-2 break-all text-base text-[var(--ink)] transition group-hover:text-[var(--sand)] sm:mt-3 sm:text-lg ${
                    link.ltr ? "text-start unicode-isolate" : ""
                  }`}
                >
                  {link.value}
                </div>
              </a>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
