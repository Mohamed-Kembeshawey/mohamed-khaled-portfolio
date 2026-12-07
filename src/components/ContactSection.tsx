import { SectionReveal } from "@/components/SectionReveal";

const links: {
  label: string;
  value: string;
  href: string;
  download?: boolean;
}[] = [
  {
    label: "Email",
    value: "mohamed.k.hussein@gmail.com",
    href: "mailto:mohamed.k.hussein@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mohamed-kembeshawey",
    href: "https://linkedin.com/in/mohamed-kembeshawey",
  },
  {
    label: "GitHub",
    value: "github.com/Mohamed-Kembeshawey",
    href: "https://github.com/Mohamed-Kembeshawey",
  },
  {
    label: "Phone",
    value: "+966 50 748 8396",
    href: "tel:+966507488396",
  },
  {
    label: "CV",
    value: "Download PDF",
    href: "/Mohamed-Khaled-CV.pdf",
    download: true,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-[var(--line)] py-14 sm:scroll-mt-24 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <SectionReveal delayMs={0}>
          <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold tracking-[0.22em] text-[var(--signal)] uppercase sm:text-xs sm:tracking-[0.28em]">
            Contact
          </p>
        </SectionReveal>
        <SectionReveal delayMs={120}>
          <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:mt-4 sm:text-5xl">
            Open to Senior Flutter and Mobile roles in KSA, GCC, Europe, and
            remote.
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
                <div className="text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase sm:text-xs sm:tracking-[0.2em]">
                  {link.label}
                </div>
                <div className="mt-2 break-all text-base text-[var(--ink)] transition group-hover:text-[var(--sand)] sm:mt-3 sm:text-lg">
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
