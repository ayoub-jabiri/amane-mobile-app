import {
  directoryCategories,
  directoryRegionId,
  directorySource,
  nationalNames,
  provinceIds,
} from "@/data/services";
import { citiesFor, locate } from "@/lib/api/harassment/logic";
import { localize } from "@/lib/i18n";
import type { DirectoryEntry, PublicCell } from "@/lib/schemas/backend";
import type { HarassmentCell, LegalSource, Locale, SupportService } from "@/types";

/*
 * Translation between the web app's harassment-map / services vocabulary and the Himaya API's.
 * Pure functions: the HTTP side lives in the route handlers and `backend.ts`.
 */

/* ------------------------------------- cells ------------------------------------- */

export type { DirectoryEntry, PublicCell };

/**
 * Published cells from the public API, as is (the backend already applies the privacy threshold
 * and bands), plus the city and landmark the web UI groups and labels them by.
 */
export function publicCellsToCells(cells: readonly PublicCell[], locale: Locale): HarassmentCell[] {
  const cities = citiesFor(locale);
  return cells.map((cell) => ({ ...cell, ...locate(cities, cell.centerLat, cell.centerLng) }));
}

/* ------------------------------------ services ----------------------------------- */

/** Date the directory entries were checked against the Projet Aïcha document. */
const DIRECTORY_VERIFIED_AT = "2026-12-04";

/**
 * Entries of the official support directory (`GET /public/centers`) as services. Entries of an unknown
 * category are skipped, and so are entries with no phone number, website or email (nothing to act on).
 * Province entries are attached to their province ("city" filter); national ones (the complaints portal and
 * the emergency numbers 19 / 177) have no region.
 */
export function directoryEntriesToServices(entries: readonly DirectoryEntry[], locale: Locale): SupportService[] {
  const source = localize<LegalSource>(directorySource, locale);

  return entries.flatMap<SupportService>((entry) => {
    const category = directoryCategories[entry.category];
    if (!category) return [];

    const info = {
      type: category.type,
      label: localize<string>(category.label, locale),
      description: localize<string>(category.description, locale),
    };
    const [phone] = entry.phones;
    const url = entry.website ? (/^https?:\/\//.test(entry.website) ? entry.website : `https://${entry.website}`) : undefined;
    if (!phone && !url && !entry.email) return [];

    const cityId = entry.province ? provinceIds[entry.province] : undefined;
    const nationalName = cityId ? undefined : nationalNames[entry.category];

    return [
      {
        id: `dir-${entry.id}`,
        name: nationalName ? localize<string>(nationalName, locale) : entry.name,
        type: info.type,
        serviceLabel: info.label,
        scope: cityId ? "local" : "national",
        // The commune, when the entry is not in the province's own town.
        locationLabel: cityId && entry.city && entry.city !== entry.province ? entry.city : undefined,
        region: cityId ? directoryRegionId : "",
        city: cityId ?? "",
        description: info.description,
        action: phone
          ? { kind: "call", phone }
          : url
            ? { kind: "link", url, label: entry.website as string }
            : { kind: "link", url: `mailto:${entry.email}`, label: entry.email as string },
        phones: entry.phones.length ? entry.phones : undefined,
        email: entry.email ?? undefined,
        address: entry.address ?? undefined,
        latitude: entry.latitude ?? undefined,
        longitude: entry.longitude ?? undefined,
        sourceType: "official_source",
        source,
        verified: true,
        verifiedAt: DIRECTORY_VERIFIED_AT,
      },
    ];
  });
}
