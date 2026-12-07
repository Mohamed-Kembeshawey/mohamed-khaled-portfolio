import type { Dictionary } from "@/i18n/dictionaries/en";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-[var(--line)] py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-8 sm:text-sm">
        <p>{dict.footer.rights}</p>
        <p>{dict.footer.location}</p>
      </div>
    </footer>
  );
}
