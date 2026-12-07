import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

const dictionaries = {
  en: () => import("@/i18n/dictionaries/en").then((m) => m.en),
  ar: () => import("@/i18n/dictionaries/ar").then((m) => m.ar),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
