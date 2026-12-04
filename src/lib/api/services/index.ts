import { z } from "zod";
import supportDirectory from "@/data/support-directory.json";
import { directorySource, mapCities } from "@/data/services";
import { USE_MOCK } from "@/lib/constants";
import { localize } from "@/lib/i18n";
import { backendDirectoryEntrySchema } from "@/lib/schemas/backend";
import type { LegalSource, Locale, MapCity, ServiceType, SupportService } from "@/types";
import { apiRequest } from "../client";
import { endpoints } from "../endpoints";
import { simulateLatency, validItems } from "../simulate";
import { directoryEntriesToServices } from "./mappers";

/** The five help families of the services filter (sketch), each covering directory service types. */
export type ServiceGroup = "listening" | "legal" | "security" | "health" | "social";

export const serviceGroups: Record<ServiceGroup, readonly ServiceType[]> = {
  listening: ["listening_center", "ngo"],
  legal: ["prosecutor", "women_unit", "human_rights", "online_portal"],
  security: ["police", "gendarmerie"],
  health: ["hospital"],
  social: ["entraide_nationale"],
};

export const serviceGroupIds = Object.keys(serviceGroups) as ServiceGroup[];

export function groupOf(type: ServiceType): ServiceGroup {
  return serviceGroupIds.find((group) => serviceGroups[group].includes(type)) ?? "listening";
}

/** The official support directory (national numbers first), in `locale`. */
export async function getServices(locale: Locale, signal?: AbortSignal): Promise<SupportService[]> {
  let entries: unknown[];
  if (USE_MOCK) {
    await simulateLatency();
    entries = supportDirectory as unknown[];
  } else {
    entries = await apiRequest(endpoints.centers, { schema: z.array(z.unknown()), signal, locale });
  }
  const services = directoryEntriesToServices(
    validItems(entries, (entry) => backendDirectoryEntrySchema.safeParse(entry)),
    locale,
  );
  return services.sort((a, b) => Number(b.scope === "national") - Number(a.scope === "national"));
}

/** The provinces used as the city filter. */
export async function getServiceCities(locale: Locale): Promise<MapCity[]> {
  return localize<MapCity[]>(mapCities, locale);
}

export async function getDirectorySource(locale: Locale): Promise<LegalSource> {
  return localize<LegalSource>(directorySource, locale);
}
