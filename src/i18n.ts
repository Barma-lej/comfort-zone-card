import type { Level, RecKey } from "./comfort";
import { TRANSLATIONS, type Translation } from "./translations";

const en = TRANSLATIONS.en;

function pick(language?: string): Translation {
  const code = (language ?? "en").toLowerCase();
  return TRANSLATIONS[code] ?? TRANSLATIONS[code.slice(0, 2)] ?? en;
}

type Section = Record<string, string>;
const lookup = (tr: Translation, section: "card" | "recommendations" | "editor" | "options", key: string) =>
  (tr[section] as Section)[key] ?? (en[section] as Section)[key];

/** Card texts and recommendations. Falls back to English, then to the key. */
export function t(language: string | undefined, key: string | RecKey): string {
  const tr = pick(language);
  return lookup(tr, "card", key) ?? lookup(tr, "recommendations", key) ?? key;
}

/** Visual editor labels. */
export function te(language: string | undefined, key: string): string {
  return lookup(pick(language), "editor", key) ?? key;
}

/** Visual editor dropdown options. */
export function to(language: string | undefined, key: string): string {
  return lookup(pick(language), "options", key) ?? key;
}

/** "Cool and dry", "Comfortable and humid", "Comfortable". */
export function describe(language: string | undefined, [tl, hl]: [Level, Level]): string {
  const s = pick(language).status;
  const temp = s.temperature[String(tl) as keyof typeof s.temperature];
  return hl === 0 ? temp : `${temp} ${s.and} ${s.humidity[String(hl) as keyof typeof s.humidity]}`;
}
