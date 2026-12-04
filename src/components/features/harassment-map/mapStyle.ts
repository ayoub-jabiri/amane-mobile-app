import baseStyle from "@/data/map-style.json";
import { MAP_STYLE_URL } from "@/lib/constants";
import type { Locale } from "@/types";

/* Map style per language, adapted from the web app's mapConfig.ts. */

const ARABIC_NAME = JSON.stringify(["get", "name:ar"]);

/**
 * Name keys tried before the style's own `name` fallback. OpenMapTiles carries few of them
 * (no `name:ary`/`name:zgh` today), so each chain ends with something readable for that language.
 */
const LABEL_KEYS: Record<Exclude<Locale, "ar">, readonly string[]> = {
  ary: ["name:ary", "name:ar"],
  zgh: ["name:zgh", "name:ber", "name:fr", "name:latin"],
  fr: ["name:fr", "name:latin"],
  en: ["name:en", "name:latin"],
};

/** Swaps `["get", "name:ar"]` in a `text-field` expression for the locale's name keys. */
export function localizeTextField(value: unknown, locale: Locale): unknown {
  if (locale === "ar" || !Array.isArray(value)) return value;
  return value.flatMap((item) =>
    JSON.stringify(item) === ARABIC_NAME
      ? LABEL_KEYS[locale].map((key) => ["get", key])
      : [localizeTextField(item, locale)],
  );
}

type StyleLayer = (typeof baseStyle.layers)[number] & { layout?: Record<string, unknown> };

const cache = new Map<Locale, string>();

/** The bundled style with place names in `locale`, as the JSON string MapLibre accepts; or the override URL. */
export function mapStyleFor(locale: Locale): string {
  if (MAP_STYLE_URL) return MAP_STYLE_URL;
  const cached = cache.get(locale);
  if (cached) return cached;
  const layers = (baseStyle.layers as StyleLayer[]).map((layer) =>
    layer.layout?.["text-field"]
      ? { ...layer, layout: { ...layer.layout, "text-field": localizeTextField(layer.layout["text-field"], locale) } }
      : layer,
  );
  const style = JSON.stringify({ ...baseStyle, layers });
  cache.set(locale, style);
  return style;
}
