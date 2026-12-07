import { SectionReveal } from "@/components/SectionReveal";

const focus = [
  "Flutter + Dart production architecture",
  "ArcGIS / Google Maps / GeoJSON field systems",
  "Offline-first storage and conflict-aware sync",
  "Firebase, REST, GraphQL, Socket.IO",
  "CI/CD, App Store, and Google Play releases",
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-[var(--line)] py-14 sm:scroll-mt-24 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionReveal delayMs={0}>
            <p className="font-[family-name:var(--font-display)] text-[10px] font-semibold tracking-[0.22em] text-[var(--signal)] uppercase sm:text-xs sm:tracking-[0.28em]">
              About
            </p>
          </SectionReveal>
          <SectionReveal delayMs={120}>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:mt-4 sm:text-5xl">
              6+ years shipping mobile products people actually use in the field.
            </h2>
          </SectionReveal>
          <SectionReveal delayMs={240}>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:mt-6 sm:text-base">
              Based in Riyadh. I build Flutter applications for government,
              enterprise, and consumer teams—especially when the hard parts are
              maps, offline work, real-time updates, and getting builds into the
              stores cleanly.
            </p>
          </SectionReveal>
          <SectionReveal delayMs={360}>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Currently deepening advanced Flutter practice and expanding into
              native Android with Kotlin and Jetpack Compose.
            </p>
          </SectionReveal>
        </div>
        <SectionReveal delayMs={480}>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 sm:p-8">
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--sand)] sm:text-lg">
              Focus areas
            </h3>
            <ul className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
              {focus.map((item) => (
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
