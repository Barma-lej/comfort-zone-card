import { describe, expect, it } from "vitest";
import { TRANSLATIONS } from "../src/translations";

const en = TRANSLATIONS.en;
const sections = ["card", "recommendations", "editor", "options"] as const;

describe.each(Object.entries(TRANSLATIONS))("translation %s", (code, tr) => {
  it("has a language name", () => {
    expect(tr.language.length).toBeGreaterThan(0);
  });

  it.each(sections)("has every %s key, none empty", (section) => {
    const expected = Object.keys(en[section]).sort();
    const actual = Object.keys(tr[section]).sort();
    expect(actual, `${code}.${section}`).toEqual(expected);
    for (const [k, v] of Object.entries(tr[section])) expect(v.trim(), `${code}.${section}.${k}`).not.toBe("");
  });

  it("has every status word", () => {
    expect(Object.keys(tr.status.temperature).sort()).toEqual(Object.keys(en.status.temperature).sort());
    expect(Object.keys(tr.status.humidity).sort()).toEqual(Object.keys(en.status.humidity).sort());
    expect(tr.status.and.trim()).not.toBe("");
  });
});
