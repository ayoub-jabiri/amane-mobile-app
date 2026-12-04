import { appAr } from "./app/ar";
import { appAry } from "./app/ary";
import { appEn } from "./app/en";
import { appFr } from "./app/fr";
import { appZgh } from "./app/zgh";
import { ar } from "./ar";
import { ary } from "./ary";
import { en } from "./en";
import { fr } from "./fr";
import { zgh } from "./zgh";

/** Every leaf path, with array indexes: `privacy.points.0.title`. */
function paths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([key, child]) => paths(child, prefix ? `${prefix}.${key}` : key));
}

/** `{name}` placeholders used in each string. */
function placeholders(value: unknown, prefix = ""): Record<string, string> {
  if (typeof value === "string") return { [prefix]: (value.match(/\{\w+\}/g) ?? []).sort().join(",") };
  if (value === null || typeof value !== "object") return {};
  return Object.assign({}, ...Object.entries(value).map(([key, child]) => placeholders(child, prefix ? `${prefix}.${key}` : key)));
}

const sets = {
  web: { ar, ary, zgh, en, fr },
  app: { ar: appAr, ary: appAry, zgh: appZgh, en: appEn, fr: appFr },
};

describe.each(Object.entries(sets))("%s messages", (_, dictionaries) => {
  const { ar: source, ...others } = dictionaries;

  it.each(Object.entries(others))("%s has exactly the Arabic keys", (_, dictionary) => {
    expect(paths(dictionary).sort()).toEqual(paths(source).sort());
  });

  it.each(Object.entries(others))("%s keeps the same placeholders", (_, dictionary) => {
    expect(placeholders(dictionary)).toEqual(placeholders(source));
  });
});
