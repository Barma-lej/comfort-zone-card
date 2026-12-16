import type { Translation } from "./types";
import de from "./de";
import en from "./en";
import ru from "./ru";

/**
 * All languages, keyed by the Home Assistant language code (first two letters).
 * To add a language: create `xx.ts` next to this file and add it here. See TRANSLATING.md.
 */
export const TRANSLATIONS: Record<string, Translation> = {
  en,
  de,
  ru,
};

export type { Translation } from "./types";
