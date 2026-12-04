import {
  internationalFramework,
  internationalFrameworkCopy,
  type InternationalFrameworkCopy,
  type InternationalInstrument,
} from "@/data/international-framework";
import { pathwaySteps } from "@/data/pathway";
import { legalReferenceLinks, rightTopics } from "@/data/rights";
import { directorySource } from "@/data/services";
import { violenceTypes } from "@/data/violence";
import { localize } from "@/lib/i18n";
import type { LegalSource, Locale, PathwayStep, RightTopic, ViolenceType } from "@/types";
import { simulateLatency } from "./simulate";

/*
 * Editorial content (guides, rights, pathway, sources). It ships with the app in every mode: the
 * backend has no content endpoints. Screens read it through these functions only, so it can move to
 * an API later without touching the UI.
 */

const byOrder = <T extends { order: number }>(items: T[]) => [...items].sort((a, b) => a.order - b.order);

export async function getViolenceTypes(locale: Locale): Promise<ViolenceType[]> {
  await simulateLatency(120);
  return byOrder(localize<ViolenceType[]>(violenceTypes, locale));
}

export async function getViolenceType(slug: string, locale: Locale): Promise<ViolenceType | null> {
  const types = await getViolenceTypes(locale);
  return types.find((type) => type.slug === slug) ?? null;
}

export async function getRightTopics(locale: Locale): Promise<RightTopic[]> {
  await simulateLatency(120);
  return byOrder(localize<RightTopic[]>(rightTopics, locale));
}

export async function getPathwaySteps(locale: Locale): Promise<PathwayStep[]> {
  await simulateLatency(120);
  return byOrder(localize<PathwayStep[]>(pathwaySteps, locale));
}

export interface SourcesContent {
  legalLinks: { label: string; url: string }[];
  international: InternationalInstrument[];
  internationalCopy: InternationalFrameworkCopy;
  directory: LegalSource;
}

export async function getSources(locale: Locale): Promise<SourcesContent> {
  await simulateLatency(120);
  return {
    legalLinks: legalReferenceLinks,
    international: localize<InternationalInstrument[]>(internationalFramework, locale),
    internationalCopy: localize<InternationalFrameworkCopy>(internationalFrameworkCopy, locale),
    directory: localize<LegalSource>(directorySource, locale),
  };
}
